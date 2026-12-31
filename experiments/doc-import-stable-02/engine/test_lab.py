import unittest,lab,copy,base64
from pathlib import Path
class Lab(unittest.TestCase):
 def setUp(self): self.x=lab.load('test.md',b'# Tema\n\nTexto\n')
 def test_preview(self): self.assertEqual(''.join(f['text'] for f in self.x['fragments']),self.x['source'])
 def test_original(self): self.assertEqual(base64.b64decode(self.x['original']),b'# Tema\n\nTexto\n')
 def test_rep(self):
  n=self.x['output']['nodes'][1]; y=lab.edit(self.x,n['id'],'representation','matrix'); self.assertEqual(y['output']['nodes'][1],{**n,'representation':'matrix'})
 def test_kind(self):
  n=self.x['output']['nodes'][1]; y=lab.edit(self.x,n['id'],'kind','generic');self.assertEqual(y['output']['nodes'][1]['representation'],n['representation'])
 def test_destination(self): self.assertEqual(lab.export(self.x,'tai')['destination'],'tai')
 def test_invalid_destination(self):
  with self.assertRaises(ValueError):lab.export(self.x,'invalid')
 def test_unknown(self):
  y=lab.edit(self.x,self.x['output']['nodes'][1]['id'],'kind','unknown');self.assertTrue(y['output']['nodes'][1]['review'])
 def test_law(self):
  y=lab.load('source.md',Path('source.md').read_bytes()); self.assertEqual(sum(n['kind']=='article' for n in y['output']['nodes']),133)
  n=next(n for n in y['output']['nodes'] if n['kind']=='article')
  with self.assertRaises(ValueError):lab.edit(y,n['id'],'kind','generic')
 def test_pdf(self):
  p=Path('preprocess_engine/fixtures/BOE-A-2015-10565-consolidado.pdf'); y=lab.load(p.name,p.read_bytes());self.assertEqual(sum(n['kind']=='article' for n in y['output']['nodes']),133)
 def test_txt(self): self.assertTrue(lab.load('a.txt',b'Hola')['source'])
 def test_docx(self):
  from docx import Document
  import io
  d=Document();d.add_heading('Tema',1);d.add_paragraph('Texto');b=io.BytesIO();d.save(b);self.assertIn('Texto',lab.load('a.docx',b.getvalue())['source'])
