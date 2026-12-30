import unittest
from pathlib import Path
from lab import load
from structure import build
from tree_edit import check
I=Path(__file__).parent.parent/'benchmark/inputs'
class HeadingRegression(unittest.TestCase):
 def test_targets(self):
  for name,expected in [('03-apuntes.txt',['BIOLOGÍA','La célula','El núcleo']),('04-setext.md',['Informe','Resultados']),('10-informe.pdf',['Informe tecnico','Resultados','Conclusiones'])]:
   with self.subTest(name=name):
    a=load(name,(I/name).read_bytes());check(a)
    self.assertEqual([n['title'] for n in a['output']['nodes'][1:]],expected)
    self.assertEqual(a,load(name,(I/name).read_bytes()))
 def test_setext_literal(self):
  s='Informe\n=======\n\nResultados\n----------\n'
  self.assertEqual(load('x.md',s.encode())['source'],s)
 def test_fenced(self):
  self.assertEqual(len(build('```\nFake\n====\n```\n')['nodes']),1)
 def test_rule(self):
  self.assertEqual(len(build('Texto.\n\n---\n')['nodes']),1)
 def test_plain_prose(self):
  self.assertEqual(len(load('x.txt',b'Una frase normal.\n\nOtra frase normal.')['output']['nodes']),1)
 def test_uniform_pdf(self):
  for name in ['11-columnas.pdf','12-tabla.pdf']:
   self.assertEqual(len(load(name,(I/name).read_bytes())['output']['nodes']),1)
