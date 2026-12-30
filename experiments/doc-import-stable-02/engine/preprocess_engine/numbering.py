from docx.oxml.ns import qn
import re
class Numbering:
 def __init__(self,d):
  self.root=d.part.numbering_part.element; self.count={}
 def resolve(self,p):
  props=[p._p.pPr]; s=p.style
  while s is not None:
   props.append(s.element.pPr); s=s.base_style
  num=lev=None
  for pr in props:
   if pr is None or pr.numPr is None: continue
   n=pr.numPr
   if num is None and n.numId is not None:num=n.numId.val
   if lev is None and n.ilvl is not None:lev=n.ilvl.val
  if not num:return None
  lev=lev or 0
  ns=self.root.xpath(f'./w:num[@w:numId="{num}"]')
  if not ns:return None
  n=ns[0]; aid=n.abstractNumId.val
  a=self.root.xpath(f'./w:abstractNum[@w:abstractNumId="{aid}"]')[0]
  def level(i):
   ov=n.xpath(f'./w:lvlOverride[@w:ilvl="{i}"]'); ls=ov[0].xpath('./w:lvl') if ov else []
   ls=ls or a.xpath(f'./w:lvl[@w:ilvl="{i}"]',namespaces={"w":"http://schemas.openxmlformats.org/wordprocessingml/2006/main"})
   if not ls:raise ValueError('missing level')
   l=ls[0]; start=ov[0].xpath('./w:startOverride') if ov else []
   def val(k,default):
    z=l.xpath('./w:'+k,namespaces={"w":"http://schemas.openxmlformats.org/wordprocessingml/2006/main"});return z[0].get(qn('w:val')) if z else default
   if l.xpath('./w:lvlRestart',namespaces={"w":"http://schemas.openxmlformats.org/wordprocessingml/2006/main"}):raise ValueError('custom restart unsupported')
   return int(start[0].get(qn('w:val'))) if start else int(val('start','1')),val('numFmt','decimal'),val('lvlText','%'+str(i+1)+'.')
  def fmt(v,f):
   if f=='decimal':return str(v)
   if f in ('lowerLetter','upperLetter'):
    if not 1<=v<=26:raise ValueError('letter beyond Z unsupported')
    c=chr(96+v);return c.upper() if f=='upperLetter' else c
   if f=='bullet':return ''
   raise ValueError('unsupported numbering '+f)
  start,f,pat=level(lev); c=self.count.setdefault(num,{})
  c[lev]=c.get(lev,start-1)+1
  for k in list(c):
   if k>lev:del c[k]
  label=re.sub(r'%([1-9])',lambda m:fmt(c.get(int(m[1])-1,level(int(m[1])-1)[0]),level(int(m[1])-1)[1]),pat)
  return label,lev
