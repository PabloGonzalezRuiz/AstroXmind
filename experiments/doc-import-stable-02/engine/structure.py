import re,json,hashlib,sys
from pathlib import Path

def build(s):
    digest=hashlib.sha256(s.encode()).hexdigest()
    nodes=[dict(id='root',parent=None,kind='document',title='',level=0,start=0,end=len(s),own_end=len(s))]
    stack=[nodes[0]]; fence=None; offset=0
    lines=s.splitlines(keepends=True)
    for i,line in enumerate(lines):
        f=re.match(r'^ {0,3}(`{3,}|~{3,})(.*)',line)
        if f:
            token=f[1]
            if fence is None: fence=token
            elif token[0]==fence[0] and len(token)>=len(fence) and not f[2].strip(): fence=None
        m=re.match(r'^ {0,3}(#{1,6})[ \t]+(.+?)\s*$',line) if fence is None and not f else None
        setext = (fence is None and not f and not m and i+1<len(lines) and bool(re.fullmatch(r' {0,3}(?:=+|-+)[ \t]*',lines[i+1].rstrip('\r\n'))) and bool(re.fullmatch(r' {0,3}[^\s#>|`~*+\-].*',line.rstrip('\r\n'))) and not re.match(r'\s*\d+[.)]\s',line) and (i==0 or not lines[i-1].strip()))
        if m or setext:
            level=len(m[1]) if m else (1 if lines[i+1].lstrip().startswith('=') else 2); title=m[2] if m else line.strip(); kind='heading'
            for pattern,k in [(r'T[IÍ]TULO\b','title'),(r'CAP[IÍ]TULO\b','chapter'),(r'Sección\b','section'),(r'Subsección\b','subsection'),(r'Artículo\s+(?:\d+|[a-záéíóú]+\.)','article'),(r'ANEXO\b','annex'),(r'(?:[IVXLCDM]+\.|\d+(?:\.\d+)+\.?)\s+','part'),(r'Disposición\s+','disposition')]:
                if re.match(pattern,title,re.I): kind=k; break
            while stack[-1]['level']>=level: stack.pop()['end']=offset
            nodes[-1]['own_end']=offset
            n=dict(id=f's{len(nodes):06d}',parent=stack[-1]['id'],kind=kind,title=title,level=level,start=offset,end=len(s),own_end=len(s))
            nodes.append(n); stack.append(n)
        offset+=len(line)
    result=dict(version='DOC-STRUCT-01',source_sha256=digest,offset_unit='unicode_codepoint',nodes=nodes)
    validate(s,result); return result

def validate(s,r):
    if hashlib.sha256(s.encode()).hexdigest()!=r['source_sha256']: raise ValueError('source mismatch')
    ns=r['nodes']; seen={}; cursor=0; stack=[]
    for n in ns:
        a,b,c=n['start'],n['own_end'],n['end']
        if n['id'] in seen or a!=cursor or not 0<=a<=b<=c<=len(s): raise ValueError('coverage or identity')
        while stack and stack[-1]['end']<=a and stack[-1]['id']!='root': stack.pop()
        if n['parent'] is None:
            if seen or a!=0 or c!=len(s): raise ValueError('root')
        else:
            if not stack or stack[-1]['id']!=n['parent'] or c>stack[-1]['end'] or n['level']<=stack[-1]['level']: raise ValueError('hierarchy')
        seen[n['id']]=n; stack.append(n); cursor=b
    if cursor!=len(s): raise ValueError('incomplete')
    return True

if __name__=='__main__':
    s=Path(sys.argv[1]).read_bytes().decode('utf-8'); r=build(s); Path(sys.argv[2]).write_text(json.dumps(r,ensure_ascii=False,indent=2),encoding='utf-8')
