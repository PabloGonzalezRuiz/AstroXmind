import unittest,copy,json
from pathlib import Path
from validator import prepare,validate
class Tests(unittest.TestCase):
 def setUp(self):
    self.s='# Ley de prueba\n\n## TÍTULO I\n\n### Artículo 1. Objeto\n\nTexto.\n\n### Artículo 2. Ámbito\n\nOtro.'; self.i=prepare(self.s); self.o=dict(version='1.0',source_sha256=self.i['source_sha256'],nodes=copy.deepcopy(self.i['preliminary']))
 def bad(self,fn):
    fn(self.o); self.assertRaises(ValueError,validate,self.s,self.i,self.o)
 def test_valid(self): self.assertTrue(validate(self.s,self.i,self.o))
 def test_law(self):
    s=Path(__file__).with_name('source.md').read_bytes().decode(); i=prepare(s); o=dict(version='1.0',source_sha256=i['source_sha256'],nodes=i['preliminary']); self.assertTrue(validate(s,i,o)); self.assertEqual(sum(n['kind']=='article' for n in o['nodes']),133)
 def test_duplicate(self): self.bad(lambda o:o['nodes'][2].update(id=o['nodes'][1]['id']))
 def test_root(self): self.bad(lambda o:o['nodes'][1].update(kind='document'))
 def test_parent(self): self.bad(lambda o:o['nodes'][-1].update(parent='missing'))
 def test_title(self): self.bad(lambda o:o['nodes'][-1].update(title='Inventado'))
 def test_kind(self): self.bad(lambda o:o['nodes'][-1].update(kind='generic'))
 def test_omit(self): self.bad(lambda o:o['nodes'][-1]['fragments'].pop())
 def test_order(self): self.bad(lambda o:o['nodes'][-1]['fragments'].reverse())
 def test_hash(self): self.bad(lambda o:o.update(source_sha256='0'*64))
 def test_extra(self): self.bad(lambda o:o['nodes'][-1].update(text='inventado'))
 def test_type(self): self.bad(lambda o:o['nodes'][-1].update(review=1))
 def test_review(self): self.bad(lambda o:o['nodes'][-1].update(review=True,reason=''))
 def test_rep(self): self.bad(lambda o:o['nodes'][-1].update(representation='invalid'))
 def test_input(self):
    self.i['fragments'][0]['text']='alterado'; self.assertRaises(ValueError,validate,self.s,self.i,self.o)
 def test_matrix(self):
    self.o['nodes'][-1]['representation']='matrix'; self.assertTrue(validate(self.s,self.i,self.o))
 def test_unknown(self):
    s='Texto ambiguo'; i=prepare(s); o=dict(version='1.0',source_sha256=i['source_sha256'],nodes=copy.deepcopy(i['preliminary'])); refs=o['nodes'][0]['fragments']; o['nodes'][0]['fragments']=[]; o['nodes'].append(dict(id='e1',parent='root',kind='unknown',title='Duda',editorial=True,fragments=refs,representation='tree',review=True,reason='Ambiguo')); self.assertTrue(validate(s,i,o)); o['nodes'][-1]['review']=False; self.assertRaises(ValueError,validate,s,i,o)
 def test_empty(self):
    i=prepare(''); self.assertTrue(validate('',i,dict(version='1.0',source_sha256=i['source_sha256'],nodes=i['preliminary'])))
if __name__=='__main__': unittest.main()
