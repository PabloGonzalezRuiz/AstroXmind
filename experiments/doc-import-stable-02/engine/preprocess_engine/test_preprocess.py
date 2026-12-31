import unittest,tempfile,os
from pathlib import Path
from docx import Document
import fitz
from preprocess import convert
class Tests(unittest.TestCase):
 def test_formats(self):
  with tempfile.TemporaryDirectory() as tmp:
   p=Path(tmp)
   (p/'a.md').write_bytes(b'# T\r\n\r\nTexto **literal**\r\n'); self.assertEqual(convert(p/'a.md')[0],'# T\n\nTexto **literal**\n')
   (p/'a.txt').write_text('Texto literal\n'); self.assertEqual(convert(p/'a.txt')[0],'Texto literal\n')
   d=Document();d.add_heading('Título',1);d.add_paragraph('Texto literal');t=d.add_table(rows=1,cols=2);t.cell(0,0).text='Uno';t.cell(0,1).text='Dos';d.save(p/'a.docx'); m,r=convert(p/'a.docx');self.assertIn('# Título',m);self.assertIn('| Uno | Dos |',m)
   d=fitz.open();page=d.new_page();page.insert_text((72,72),'Texto literal');d.save(p/'a.pdf');d.close();self.assertIn('Texto literal',convert(p/'a.pdf')[0])
 def test_boe(self):
  p=Path(os.environ.get('BOE_FIXTURE',Path(__file__).parent/'fixtures'/'BOE-A-2015-10565-consolidado.pdf'));m,r=convert(p);self.assertEqual(r['details']['counts']['Artículo'],133);self.assertTrue(r['details']['body_nonwhitespace_preserved']);self.assertGreater(len(r['blocks']),1000);self.assertFalse(any(b['kind']=='markdown' for b in r['blocks']));self.assertEqual(convert(p)[0],m)
if __name__=='__main__':unittest.main()
