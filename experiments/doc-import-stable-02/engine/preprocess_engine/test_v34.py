import unittest,tempfile
from pathlib import Path
from docx import Document
from preprocess import convert,Block,render
class V34(unittest.TestCase):
 def test_mixed(self):
  self.assertEqual(render([Block('paragraph','A bold word',runs=(('A ',False,False),('bold',True,False),(' word',False,False)))]),'A **bold** word\n')
 def test_intraword(self):
  self.assertEqual(render([Block('paragraph','foobar',runs=(('foo',True,False),('bar',False,False)))]),'foobar\n')
 def test_word_numbering(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.docx';d=Document();d.add_paragraph('Uno',style='List Number');d.add_paragraph('Dos',style='List Number');d.save(p);m,r=convert(p);self.assertEqual(m,'1. Uno\n2. Dos\n');self.assertEqual([b['marker'] for b in r['blocks']],['1.','2.'])
 def test_word_runs(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.docx';d=Document();q=d.add_paragraph('Texto ');q.add_run('fuerte').bold=True;d.save(p);self.assertIn('Texto **fuerte**',convert(p)[0])
