import importlib.util, pathlib, unittest
spec=importlib.util.spec_from_file_location('aligner',pathlib.Path(__file__).resolve().parents[1]/'scripts/semantic-xmind-align.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Alignment(unittest.TestCase):
 def test_nodes(self):
  root={'id':'p','title':'derecho','children':{'attached':[{'id':'c','title':'la\nlibertad','extensions':[{'provider':'org.xmind.ui.numbering','content':{'pattern':'numeral-arabic'}}]},{'id':'a','title':'LA LIBERTAD.'},{'id':'b','title':'de'}]}}
  rows=list(m.align(root,'derecho de la libertad de todos'))
  self.assertEqual([x['kind'] for x in rows],['exact','exact','approximate','ambiguous'])
  self.assertEqual(rows[1]['parent'],'p')
  self.assertEqual(rows[1]['lineBreaks'],1)
  self.assertEqual(rows[1]['numbering'],[{'pattern':'numeral-arabic'}])
  self.assertEqual(rows[1]['span'],[11,22])
if __name__=='__main__': unittest.main()
