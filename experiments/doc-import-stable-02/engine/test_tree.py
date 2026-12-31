import unittest,lab
from tree_edit import operate,check
class Tree(unittest.TestCase):
 def setUp(self):
  self.x=lab.load('a.md',b'# A\n\nUno\n\nDos\n\n# B\n\nTres\n\n# C\n\nCuatro\n');self.a,self.b,self.c=[n['id'] for n in self.x['output']['nodes'][1:]]
 def test_split(self):
  y=operate(self.x,'split',self.a,1);self.assertEqual(len(y['output']['nodes']),5);self.assertTrue(check(y));self.assertEqual(y['source'],self.x['source'])
 def test_group(self):
  y=operate(self.x,'group',self.a);self.assertEqual(y['output']['nodes'][2]['id'],self.a);self.assertTrue(check(y))
 def test_move(self):
  y=operate(self.x,'move',self.a,self.b);self.assertEqual(next(n for n in y['output']['nodes'] if n['id']==self.a)['parent'],self.b);self.assertTrue(check(y))
 def test_order(self):
  y=operate(self.x,'down',self.a);self.assertEqual(y['output']['nodes'][1]['id'],self.b);self.assertTrue(check(y))
 def test_cycle(self):
  with self.assertRaises(ValueError):operate(self.x,'move',self.a,self.a)
 def test_immutable(self):
  y=operate(self.x,'down',self.a);self.assertEqual(self.x['output']['nodes'][1]['id'],self.a);self.assertEqual(y['original'],self.x['original'])
 def test_legal(self):
  x=lab.load('law.md','# Titulo\n\n## Articulo\n\nTexto\n\n## Artículo 1. Objeto\n\nTexto\n'.encode());n=x['output']['nodes'][-1]
  with self.assertRaises(ValueError):operate(x,'move',n['id'],'root')
 def test_export(self):self.assertEqual(lab.export(operate(self.x,'down',self.a),'admin')['destination'],'admin')
