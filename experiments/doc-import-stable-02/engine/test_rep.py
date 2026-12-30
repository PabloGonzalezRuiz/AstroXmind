import unittest,json,copy
from pathlib import Path
from collections import Counter
from rep import *
from validator import prepare,validate
class RepTests(unittest.TestCase):
 def node(self,k='article',review=False): return dict(id='x',kind=k,review=review,parent='root',title='Texto',fragments=['f1'],representation='tree')
 def test_defaults(self):
    for k in KINDS: self.assertEqual(suggest(self.node(k))['representation'],'treetable' if k in ('article','disposition') else 'tree')
 def test_unknown(self): self.assertTrue(suggest(self.node('unknown'))['visual_review'])
 def test_matrix(self): self.assertEqual(suggest(self.node(),explicit='matrix')['representation'],'matrix')
 def test_independent(self):
    n=self.node(review=True); old=copy.deepcopy(n); s=select(suggest(n),'matrix'); a=apply(n,s); self.assertEqual(n,old); self.assertEqual(a,{**old,'representation':'matrix'}); self.assertTrue(presentation(a,s)['logical_review'])
 def test_uncertain(self): self.assertTrue(suggest(self.node(),uncertain=True)['visual_review'])
 def test_confirm(self): self.assertFalse(confirm(suggest(self.node('unknown')))['visual_review'])
 def test_config(self):
    c=catalog(); c['defaults']['article']='matrix'; self.assertEqual(suggest(self.node(),c)['representation'],'matrix')
 def test_invalid(self): self.assertRaises(ValueError,select,suggest(self.node()),'invalid')
 def test_identity(self): self.assertRaises(ValueError,apply,self.node(),{**suggest(self.node()),'id':'other'})
 def test_icons(self):
    n=self.node('unknown'); self.assertEqual(presentation(n,suggest(n))['warning_icon'],'alert-circle')
 def test_pilot(self):
    source=Path('source.md').read_bytes().decode(); i=prepare(source); o=json.loads(Path('pilot-output.json').read_text()); states=[suggest(n) for n in o['nodes']]; out={**o,'nodes':[apply(n,s) for n,s in zip(o['nodes'],states)]}; self.assertTrue(validate(source,i,out)); self.assertEqual(sum(n['kind']=='article' and n['representation']=='treetable' for n in out['nodes']),133)
