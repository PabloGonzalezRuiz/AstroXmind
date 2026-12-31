import unittest,tempfile,fitz
from pathlib import Path
from docx import Document
from docx.oxml import OxmlElement
from preprocess import convert,Block,render
from pdf_generic import extract_pdf
class Fix03(unittest.TestCase):
 def test_discontinuous(self):
  self.assertEqual(render([Block('list_item','A',source='body:1',marker='1.'),Block('list_item','B',source='body:2',marker='3.')]),'1\\. A\n\n3\\. B\n')
 def test_header(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.docx';d=Document();table=d.add_table(rows=2,cols=2);table.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
   for row,values in zip(table.rows,[['A','B'],['C','D']]):
    for c,v in zip(row.cells,values):c.text=v
   d.save(p);self.assertEqual(convert(p)[0],'| A | B |\n| --- | --- |\n| C | D |\n')
 def test_pdf_grid(self):
  with fitz.open() as d:
   p=d.new_page()
   for x in (50,150,250):p.draw_line((x,50),(x,110))
   for y in (50,80,110):p.draw_line((50,y),(250,y))
   for x,y,t in [(60,70,'A'),(160,70,'B'),(60,100,'C'),(160,100,'D')]:p.insert_text((x,y),t)
   blocks,_,_=extract_pdf(d);self.assertEqual(len(blocks),1);self.assertEqual(blocks[0].rows,(('A','B'),('C','D')))
 def test_pdf_ambiguous(self):
  with fitz.open() as d:
   p=d.new_page()
   for x,y,t in [(60,70,'A'),(160,70,'B'),(60,100,'C'),(160,100,'D')]:p.insert_text((x,y),t)
   blocks,_,_=extract_pdf(d);self.assertEqual([b.text for b in blocks],['A','B','C','D']);self.assertFalse(any(b.kind=='table' for b in blocks))
