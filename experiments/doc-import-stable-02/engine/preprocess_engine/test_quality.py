import unittest,tempfile
from pathlib import Path
import fitz
from preprocess import convert,Block,render
class Quality(unittest.TestCase):
 def test_styles(self):
  self.assertEqual(render([Block('paragraph','Bold',runs=(('Bold',True,False),))]),'**Bold**\n')
  self.assertEqual(render([Block('paragraph','Italic',runs=(('Italic',False,True),))]),'*Italic*\n')
 def test_number(self):
  self.assertEqual(render([Block('list_item','9. literal',runs=(('9. literal',True,False),))]),'9\\. literal\n')
 def test_margin(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.pdf';d=fitz.open()
   for i in range(3):
    page=d.new_page();page.insert_text((72,30),'Repeated header');page.insert_text((72,120),'Body repeated');page.insert_text((72,150),f'Unique {i}')
   d.save(p);d.close();m,r=convert(p);self.assertNotIn('Repeated header',m);self.assertEqual(m.count('Body repeated'),3);self.assertEqual(len(r['details']['excluded_margin_lines']),3)
 def test_boe_exact(self):
  p=Path(__file__).resolve().parent;self.assertEqual(convert(p/'fixtures'/'BOE-A-2015-10565-consolidado.pdf')[0].encode(),(p.parent/'source.md').read_bytes())
