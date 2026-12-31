import unittest,copy
from batch import item,plan,preview
class Batch(unittest.TestCase):
 def setUp(self): self.a=item('a.md',b'# A\n\nTexto.\n','tai');self.b=item('b.txt',b'Otro texto.','notes')
 def test_two(self): self.assertEqual(len(plan([self.a,self.b])['documents']),2)
 def test_dest(self): self.assertEqual([x['destination'] for x in plan([self.a,self.b])['documents']],['tai','notes'])
 def test_empty(self):
  with self.assertRaises(ValueError): plan([])
 def test_duplicate(self):
  with self.assertRaises(ValueError): plan([self.a,self.a])
 def test_original(self):
  self.a['session']['original']=self.b['session']['original']
  with self.assertRaises(ValueError): plan([self.a])
 def test_invalid_dest(self):
  self.b['destination']='bad'
  with self.assertRaises(ValueError): plan([self.a,self.b])
 def test_preview(self):
  s=self.a['session'];n=s['output']['nodes'][-1];self.assertIn('Texto',preview(s,n['id'])['text'])
 def test_scope(self): self.assertNotEqual(self.a['id'],self.b['id'])
