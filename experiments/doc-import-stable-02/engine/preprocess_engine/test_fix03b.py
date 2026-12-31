import unittest,tempfile,fitz
from pathlib import Path
from docx import Document
from preprocess import convert,Block,render
from pdf_generic import extract_pdf
class Fix03B(unittest.TestCase):
 def test_borderless(self):
  with fitz.open() as d:
   p=d.new_page()
   for x,y,t in [(50,100,'Equipo'),(250,100,'Estado'),(50,130,'Servidor'),(250,130,'Operativo')]:p.insert_text((x,y),t)
   b,w,_=extract_pdf(d);self.assertEqual(b[0].rows,(('Equipo','Estado'),('Servidor','Operativo')));self.assertEqual(len(b),1);self.assertTrue(any('Borderless' in x for x in w))
 def test_header_inferred(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.docx';d=Document();table=d.add_table(rows=2,cols=2)
   for i,row in enumerate(table.rows):
    for j,c in enumerate(row.cells):c.paragraphs[0].add_run(str(i)+str(j)).bold=(i==0)
   d.save(p);md,r=convert(p);self.assertTrue(md.startswith('| 00 | 01 |'));self.assertTrue(any('inferred header' in x for x in r['warnings']))
 def test_nested(self):
  b=[Block('list_item',t,level=l,source='body:'+str(i),marker=m) for i,(t,l,m) in enumerate([('A',0,'1.'),('B',1,'1.'),('C',1,'2.'),('D',0,'2.')])];self.assertEqual(render(b),'1. A\n    1. B\n    2. C\n2. D\n')
 def test_composite_preserved(self):
  b=[Block('list_item','A',source='body:0',marker='1.'),Block('list_item','B',level=1,source='body:1',marker='1.1.')];self.assertIn('1.1. B',render(b))
