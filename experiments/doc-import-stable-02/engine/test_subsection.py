import unittest, copy
from pathlib import Path
import lab
from validator import prepare,validate
from batch import item,plan
class SubsectionTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.raw=(Path(__file__).parent/'preprocess_engine/fixtures/BOE-A-2015-10566-consolidado.pdf').read_bytes()
  cls.x=lab.load('law.pdf',cls.raw)
 def test_parents(self):
  ns=self.x['output']['nodes']; subs=[n for n in ns if n['kind']=='subsection']; self.assertEqual(len(subs),2)
  for n,expected in zip(subs,[range(15,19),range(19,23)]):
   self.assertEqual(next(a for a in ns if a['id']==n['parent'])['kind'],'section')
   self.assertEqual([int(a['title'].split()[1].rstrip('.')) for a in ns if a['parent']==n['id']],list(expected));self.assertEqual(n['representation'],'tree');self.assertFalse(n['review'])
 def test_exit(self):
  ns=self.x['output']['nodes']; n=next(n for n in ns if n['title'].startswith('Artículo 23.'));self.assertEqual(next(a for a in ns if a['id']==n['parent'])['kind'],'section')
 def test_protection(self):
  x=copy.deepcopy(self.x);n=next(n for n in x['output']['nodes'] if n['kind']=='subsection');n['kind']='generic';self.assertRaises(ValueError,validate,x['source'],prepare(x['source']),x['output']);self.assertRaises(ValueError,lab.check,x)
 def test_export(self):
  p=plan([item('law.pdf',self.raw,'tai')]);d=p['documents'][0];self.assertEqual(sum(n['kind']=='article' for n in d['output']['nodes']),166);self.assertEqual(''.join(f['text'] for f in d['fragments']),d['source'])
