import re
from collections import Counter

def extract_pdf(doc, ocr=False, language="spa"):
    from preprocess import Block
    pages=[]; warnings=[]; removed=[]; layouts=[]; ocr_pages=[]
    from layout import inspect_page, reading_order
    for p in doc:
        lines=[]
        for bi,b in enumerate(p.get_text('dict',sort=True)['blocks']):
            for l in b.get('lines',[]):
                t=''.join(s['text'] for s in l['spans'])
                if t.strip(): lines.append((l['bbox'],t,l['spans'],bi))
        tables,images,issues=inspect_page(p)
        lines,columns=reading_order(lines,p.rect.width,tables)
        layouts.append(dict(page=p.number+1,tables=tables,images=images,two_columns=columns))
        warnings.extend(f"Page {p.number+1}: {x}" for x in issues)
        if columns: warnings.append(f"Page {p.number+1}: two-column order inferred; review")
        pages.append(lines)
    def key(p,l):
        (x,y,x1,y1),t,_,_=l
        zone='top' if y1<=p.rect.height*.08 else 'bottom' if y>=p.rect.height*.92 else None
        return (zone,t.strip()) if zone else None
    counts=Counter(k for p,ls in zip(doc,pages) for k in {key(p,l) for l in ls} if k)
    candidates={k for k,n in counts.items() if n>=3 and n==len(doc)}
    # Infer only distinct larger font tiers with a credible body-size baseline.
    sizes=Counter(round(s['size'],1) for ls in pages for _,t,spans,_ in ls if len(t.split())>=3 and t.rstrip().endswith(('.', '!', '?')) for s in spans)
    body=sizes.most_common(1)[0][0] if sizes and sum(sizes.values())>=2 else None
    if any(re.fullmatch(r'\s*§\s*\d+\s*',l[1]) for ls in pages for l in ls): body=None
    def heading_size(l):
        _,t,spans,_=l
        if not body or not spans or len(t.split())>12 or len(t)>100 or t.rstrip().endswith(('.', '!', '?', ':')) or re.match(r'^\s*(?:\d+[.)]|[•–])\s',t): return None
        ss={round(s['size'],1) for s in spans}
        return next(iter(ss)) if len(ss)==1 and min(ss)>=body*1.25 else None
    tiers=sorted({v for ls in pages for l in ls if (v:=heading_size(l)) is not None},reverse=True)
    inferred=[]
    blocks=[]
    for i,(p,ls) in enumerate(zip(doc,pages)):
        if not ls:
            layouts[i]['text_status']='scan_candidate' if layouts[i]['images'] else 'no_native_text'
            if ocr and layouts[i]['images']:
                from ocr_local import recognize
                try:
                    result=recognize(p,language); ocr_pages.append(dict(page=i+1,status='recognized' if result['lines'] else 'empty',**result))
                    for line in result['lines']:
                        blocks.append(Block('paragraph',line['text'],source=f"page:{i+1};ocr;bbox:{line['bbox']}"))
                    warnings.append(f'Page {i+1}: OCR output requires review')
                except (OSError,ValueError,RuntimeError,__import__('subprocess').SubprocessError) as e:
                    ocr_pages.append(dict(page=i+1,status='failed',error=str(e))); warnings.append(f'Page {i+1}: OCR failed; review original')
            else: warnings.append(f'Page {i+1}: no native text; review or enable OCR')
        elif ocr and layouts[i]['images']:
            warnings.append(f'Page {i+1}: native text retained; embedded image text not recognized')
        prev=None
        # Promote only rectangular detected tables whose cell text exactly accounts for native lines.
        promoted={}; consumed=set()
        if not any(re.fullmatch(r'\s*§\s*\d+\s*',l[1]) for page in pages for l in page):
            for table in layouts[i]['tables']:
                x,y,r,b=table['bbox']; rows=table['rows']
                inside=[j for j,l in enumerate(ls) if x-1<=l[0][0] and y-1<=l[0][1] and l[0][2]<=r+1 and l[0][3]<=b+1]
                canon=lambda t: re.sub(r'\s+','',t)
                if inside and not consumed.intersection(inside) and len({len(row) for row in rows})==1 and Counter(canon(ls[j][1]) for j in inside)==Counter(canon(c) for row in rows for c in row if c.strip()):
                    promoted[inside[0]]=Block('table',rows=tuple(tuple(row) for row in rows),source=f'page:{i+1};bbox:{table["bbox"]}')
                    consumed.update(inside); warnings.append(f'Page {i+1}: table reconstructed; verify header semantics')
        for j,l in enumerate(ls):
            if j in consumed:
                if j in promoted: blocks.append(promoted[j])
                prev=None; continue
            bbox,t,spans,bi=l
            if key(p,l) in candidates: removed.append(dict(page=i+1,text=t,bbox=bbox)); prev=None; continue
            runs=tuple((s['text'],bool(s['flags']&16),bool(s['flags']&2)) for s in spans)
            kind='list_item' if re.match(r'^\s*(?:\d+[.)]|[a-zA-Z]\)|[•–])\s',t) else 'paragraph'
            loc=f'page:{i+1};bbox:{bbox}'
            hs=heading_size(l)
            if hs is not None:
                level=min(6,tiers.index(hs)+1); blocks.append(Block('heading',t,level,source=loc)); inferred.append(dict(page=i+1,text=t,level=level)); prev=None; continue
            if prev and kind=='paragraph' and blocks[-1].kind=='paragraph':
                pb,pi=prev; old=blocks[-1]; h=pb[3]-pb[1]
                if pi==bi and abs(pb[0]-bbox[0])<2 and 0<=bbox[1]-pb[1]<=h*1.35 and old.text[-1:].isalnum() and t[:1].islower() and pb[2]-pb[0]>p.rect.width*.35:
                    blocks[-1]=Block('paragraph',old.text+' '+t,source=old.source+';'+loc,runs=old.runs+((' ',False,False),)+runs)
                else:blocks.append(Block(kind,t,source=loc,runs=runs))
            else:blocks.append(Block(kind,t,source=loc,runs=runs))
            prev=(bbox,bi)
    if inferred: warnings.append('PDF: inferred typographic headings; review')
    if removed: warnings.append('Repeated margin text excluded from Markdown; retained in report for review')
    return blocks,warnings,dict(pages=len(doc),excluded_margin_lines=removed,layout=layouts,ocr_pages=ocr_pages,inferred_headings=inferred)
