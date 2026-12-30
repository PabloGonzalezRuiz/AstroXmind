import hashlib, base64

def inspect_page(p):
    tables=[]; warnings=[]
    try:
        for t in p.find_tables().tables:
            rows=t.extract()
            if rows and len(rows)>1 and len(rows[0])>1 and all(c is not None for r in rows for c in r):
                tables.append({'bbox':tuple(t.bbox),'rows':rows})
            else: warnings.append('Irregular table retained as text')
    except Exception as e: warnings.append('Table detection failed: '+str(e))
    # Conservative borderless candidate: whole page is a regular grid of short labels.
    if not tables and not p.get_drawings():
        words=p.get_text('words'); bands=[]
        for word in sorted(words,key=lambda w:(w[1],w[0])):
            if not bands or abs(word[1]-bands[-1][0][1])>3: bands.append([])
            bands[-1].append(word)
        if 2<=len(bands)<=30 and all(2<=len(b)<=8 and all(len(w[4])>=2 for w in b) for b in bands):
            bands=[sorted(b,key=lambda w:w[0]) for b in bands]; n=len(bands[0])
            if all(len(b)==n and all(abs(w[0]-bands[0][j][0])<=3 for j,w in enumerate(b)) and all(b[j+1][0]-b[j][2]>=35 for j in range(n-1)) for b in bands):
                gaps=[bands[j+1][0][1]-bands[j][0][1] for j in range(len(bands)-1)]
                if min(gaps)>=12 and max(gaps)-min(gaps)<=4:
                    tables.append(dict(bbox=(min(w[0] for w in words),min(w[1] for w in words),max(w[2] for w in words),max(w[3] for w in words)),rows=[[w[4] for w in b] for b in bands],inferred=True))
                    warnings.append('Borderless grid inferred; review table versus aligned labels')
    images=[]
    for b in p.get_text('dict')['blocks']:
        if b['type']==1 and b.get('image'):
            data=b['image']; images.append(dict(bbox=b['bbox'],sha256=hashlib.sha256(data).hexdigest(),extension=b['ext'],base64=base64.b64encode(data).decode()))
    return tables,images,warnings

def reading_order(lines,width,tables=()):
    # Only reorder clear two-column layouts; spanning lines delimit bands.
    mid=width/2; gap=width*.025
    def side(l):
        x,y,r,b=l[0]
        return 0 if r<mid-gap else 1 if x>mid+gap else 2
    left=[l for l in lines if side(l)==0]; right=[l for l in lines if side(l)==1]
    if len(left)<2 or len(right)<2 or max(min(l[0][1] for l in left),min(l[0][1] for l in right))>=min(max(l[0][3] for l in left),max(l[0][3] for l in right)): return lines,False
    # Tables and short aligned labels are ambiguous: retain physical order.
    if tables: return lines,False
    if min(len(left),len(right))==2 and not all(len(l[1].split())>=3 and l[0][2]-l[0][0]>=width*.15 for l in left+right): return lines,False
    out=[]; band=[]
    for l in sorted(lines,key=lambda l:(l[0][1],l[0][0])):
        if side(l)==2:
            out.extend(sorted(band,key=lambda q:(side(q),q[0][1]))); band=[]; out.append(l)
        else: band.append(l)
    out.extend(sorted(band,key=lambda q:(side(q),q[0][1])))
    return out,True
