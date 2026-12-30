import argparse, hashlib, json, re
from dataclasses import dataclass, asdict
from pathlib import Path
import fitz
from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn
from boe import extract as boe_extract, collection_profile

@dataclass(frozen=True)
class Block:
    kind: str
    text: str = ''
    level: int = 0
    rows: tuple = ()
    source: str = ''
    runs: tuple = ()
    marker: str = ''

def escape(s):
    s=re.sub(r'([\\`*_\[\]<>|])',r'\\\1',s)
    return re.sub(r'(?m)^(\s*)(#|[-+>]|\d+[.)])(?=\s)',lambda m:m[1]+(m[2][:-1]+'\\'+m[2][-1] if m[2][0].isdigit() else '\\'+m[2]),s)

def normalize(blocks):
    # Do not strip meaningful spaces, join uncertain paragraphs or normalize Unicode.
    return [Block(b.kind,b.text.replace('\r\n','\n').replace('\r','\n'),b.level,b.rows,b.source,b.runs,b.marker) for b in blocks]

def render_runs(b):
    # Avoid changing literal list markers or formatting ambiguous run boundaries.
    if not b.runs or b.kind=='list_item' or ''.join(r[0] for r in b.runs)!=b.text: return escape(b.text)
    if len(b.runs)==1:
        t,bold,italic=b.runs[0]; marker='***' if bold and italic else '**' if bold else '*' if italic else ''
        if marker and t==t.strip() and t: return marker+escape(t)+marker
    # Only format whole words/runs; ambiguous intraword boundaries stay literal.
    merged=[]
    for t,bold,italic in b.runs:
        if merged and merged[-1][1:]==(bold,italic): merged[-1]=(merged[-1][0]+t,bold,italic)
        else: merged.append((t,bold,italic))
    out=[]
    for i,(t,bold,italic) in enumerate(merged):
        marker='***' if bold and italic else '**' if bold else '*' if italic else ''
        if not marker or not t.strip():out.append(escape(t));continue
        core=t.strip(); left=t[:len(t)-len(t.lstrip())]; right=t[len(t.rstrip()):]
        if (not left and i and merged[i-1][0][-1:].isalnum() and core[0].isalnum()) or (not right and i+1<len(merged) and merged[i+1][0][:1].isalnum() and core[-1].isalnum()):return escape(b.text)
        out.append(left+marker+escape(core)+marker+right)
    return ''.join(out)

def render(blocks):
    if len(blocks)==1 and blocks[0].kind in ('markdown','plain'):
        b=blocks[0]; return b.text if b.kind=='markdown' else escape(b.text)
    out=[]; skip=set()
    for idx,b in enumerate(blocks):
        if idx in skip: continue
        if b.kind=='list_item' and b.source.startswith('body:') and b.level==0:
            end=idx+1
            while end<len(blocks) and blocks[end].kind=='list_item' and blocks[end].source.startswith('body:'): end+=1
            seq=blocks[idx:end]; counters={}; valid=any(x.level>0 for x in seq)
            for j,x in enumerate(seq):
                if x.level<0 or x.level>8 or (j and x.level>seq[j-1].level+1): valid=False; break
                for k in list(counters):
                    if k>x.level: del counters[k]
                counters[x.level]=counters.get(x.level,0)+1
                if x.marker!=str(counters[x.level])+'.' or not x.text.strip() or '\n' in x.text: valid=False; break
            if valid:
                out.append('\n'.join('    '*x.level+x.marker+' '+escape(x.text) for x in seq)); skip.update(range(idx+1,end)); continue
        if b.kind=='heading': out.append('#'*b.level+' '+escape(b.text))
        elif b.kind=='table':
            n=len(b.rows[0]); row=lambda r:'| '+' | '.join(escape(c).replace('\n','<br>') for c in r)+' |'
            out.append('\n'.join(([row(b.rows[0]),row(['---']*n)]+[row(r) for r in b.rows[1:]]) if b.marker in ('header','inferred_header') else ([row(['']*n),row(['---']*n)]+[row(r) for r in b.rows])))
        elif b.kind=='markdown': out.append(b.text)
        elif b.kind=='list_item' and b.source.startswith('body:') and b.level==0 and re.fullmatch(r'[1-9]\d{0,8}[.)]',b.marker):
            # Only emit semantic Markdown for contiguous sequences starting at one.
            start=idx
            while start and blocks[start-1].kind=='list_item' and blocks[start-1].level==0 and blocks[start-1].source.startswith('body:'): start-=1
            end=idx+1
            while end<len(blocks) and blocks[end].kind=='list_item' and blocks[end].level==0 and blocks[end].source.startswith('body:'): end+=1
            seq=blocks[start:end]
            if len(seq)>1 and all(x.marker==str(j+1)+b.marker[-1] for j,x in enumerate(seq)):
                if idx==start: out.append('\n'.join(x.marker+' '+escape(x.text) for x in seq))
            else: out.append(escape(b.marker+' ')+render_runs(b))
        else: out.append(('  '*b.level+escape(b.marker+' ') if b.marker else '')+render_runs(b))
    return '\n\n'.join(out)+'\n'

def extract(path, ocr=False, language="spa"):
    ext=path.suffix.lower(); w=[]; details={}; blocks=[]
    if ext in ('.md','.txt'):
        blocks=[Block('markdown' if ext=='.md' else 'plain',path.read_bytes().decode('utf-8-sig'),source='file')]
        if ext=='.txt':
            raw=blocks[0].text
            lines=raw.splitlines()
            # Require an explicit uppercase document title and isolated short labels followed by prose.
            if lines and lines[0].strip().isupper() and 2<=len(lines[0].strip())<=80 and len(lines)>2 and not lines[1].strip():
                candidates=[i for i in range(2,len(lines)-1) if not lines[i-1].strip() and re.fullmatch(r'[^\W\d_][\w ]{2,69}',lines[i].strip()) and lines[i].strip()[0].isupper() and len(lines[i].split())<=8 and len(lines[i+1].split())>=3 and lines[i+1].rstrip().endswith(('.', '!', '?'))]
                if len(candidates)>=2:
                    blocks=[]; start=0
                    for i in [0]+candidates:
                        if i>start: blocks.append(Block('plain','\n'.join(lines[start:i]).strip('\n'),source=f'lines:{start+1}-{i}'))
                        blocks.append(Block('heading',lines[i],1 if i==0 else 2,source=f'line:{i+1}')); start=i+1
                    if start<len(lines): blocks.append(Block('plain','\n'.join(lines[start:]).strip('\n'),source=f'lines:{start+1}-{len(lines)}'))
                    blocks=[b for b in blocks if b.text]; w.append('TXT: inferred headings; review'); details['inferred_headings']=True
    elif ext=='.pdf':
        with fitz.open(path) as d:
            if collection_profile(d.get_toc()) or (len(d) and 'LEGISLACIÓN CONSOLIDADA' in d[0].get_text() and any(t=='[Preámbulo]' for _,t,_ in d.get_toc())):
                blocks,details=boe_extract(path); return blocks,['BOE profile: index excluded; paragraph semantics require review'],details
            from pdf_generic import extract_pdf
            blocks,w,details=extract_pdf(d,ocr=ocr,language=language)
            w.append('Generic PDF: physical lines retained; paragraph reconstruction, inferred column order and mixed typography require review; table and image candidates retained in JSON')
    elif ext=='.docx':
        d=Document(path)
        from numbering import Numbering
        numbering=Numbering(d)
        for i,node in enumerate(d.element.body):
            loc=f'body:{i}'
            if node.tag==qn('w:p'):
                p=Paragraph(node,d); t=p.text; style=p.style.name if p.style else ''; m=re.fullmatch(r'Heading ([1-9])',style)
                if not t: continue
                if m or style=='Title': blocks.append(Block('heading',t,min(6,int(m[1])) if m else 1,source=loc))
                else:
                    is_list='List' in style or bool(node.xpath('.//w:numPr'))
                    marker=''; level=0
                    try:
                        result=numbering.resolve(p)
                        if result: marker,level=result; is_list=True
                        elif is_list:w.append(f'{loc}: automatic numbering not resolved')
                    except (ValueError,IndexError,AttributeError,KeyError) as e:w.append(f'{loc}: {e}')
                    runs=tuple((r.text,bool(r.bold),bool(r.italic)) for r in p.runs if r.text)
                    blocks.append(Block('list_item' if is_list else 'paragraph',t,level=level,source=loc,runs=runs,marker=marker))
            elif node.tag==qn('w:tbl'):
                rows=tuple(tuple(c.text for c in r.cells) for r in Table(node,d).rows)
                if rows and len({len(r) for r in rows})==1 and rows[0]:
                    explicit=bool(node.xpath('./w:tr[1]/w:trPr/w:tblHeader[not(@w:val="0") and not(@w:val="false") and not(@w:val="off")]'))
                    table=Table(node,d)
                    def bold_row(row):
                        runs=[r for c in row.cells for p in c.paragraphs for r in p.runs if r.text.strip()]
                        return bool(runs) and all(r.bold is True for r in runs)
                    inferred=not explicit and len(rows)>1 and not node.xpath('./w:tr[1]/w:trPr/w:tblHeader') and bold_row(table.rows[0]) and not any(bold_row(r) for r in table.rows[1:]) and not node.xpath('.//w:gridSpan|.//w:vMerge')
                    blocks.append(Block('table',rows=rows,source=loc,marker='header' if explicit else 'inferred_header' if inferred else ''))
                    if inferred: w.append(f'{loc}: inferred header from bold first row; review')
                    w.append(f'{loc}: verify merged cells and header semantics')
                else:
                    w.append(f'{loc}: irregular table'); blocks.extend(Block('paragraph',' | '.join(r),source=loc) for r in rows)
        if d.inline_shapes: w.append('Embedded images not exported')
        w.append('Review inline formatting, hyperlinks, notes, headers and footers')
    else: raise ValueError('Supported: PDF, DOCX, MD, TXT (UTF-8)')
    return blocks,w,details

def convert(path, ocr=False, language="spa"):
    path=Path(path); blocks,w,details=extract(path,ocr=ocr,language=language); blocks=normalize(blocks); md=render(blocks)
    sha=lambda b:hashlib.sha256(b).hexdigest()
    return md,dict(version='3.7-rc1-fix03b-experimental',source=path.name,source_sha256=sha(path.read_bytes()),output_sha256=sha(md.encode()),warnings=w,details=details,blocks=[asdict(b) for b in blocks])

def write_conversion(source, output, ocr=False, language='spa'):
    source=Path(source); output=Path(output); report=output.with_suffix('.json')
    if output.suffix.lower() != '.md': raise ValueError('Output must have .md extension')
    for target in (output,report):
        if target.resolve()==source.resolve() or (target.exists() and target.samefile(source)):
            raise ValueError('Output must not overwrite source')
        if target.exists(): raise FileExistsError(str(target))
    md,r=convert(source,ocr=ocr,language=language)
    payload=json.dumps(r,ensure_ascii=False,indent=2).encode('utf-8')
    created=[]
    try:
        for target,data in ((output,md.encode('utf-8')),(report,payload)):
            with target.open('xb') as f:
                created.append(target); f.write(data)
    except Exception:
        for target in created: target.unlink(missing_ok=True)
        raise
    return r

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('output');p.add_argument('--ocr',action='store_true');p.add_argument('--language',default='spa');a=p.parse_args();write_conversion(a.source,a.output,ocr=a.ocr,language=a.language)
