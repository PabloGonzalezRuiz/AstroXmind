import unittest
from structure import build
from preprocess_engine.boe import collection_profile
class GenericStructure(unittest.TestCase):
 def test_technical(self):
  self.assertTrue(collection_profile([[1,'§ 32. Norma',1],[2,'I. Objeto',2]]))
 def test_annex(self):
  n=build('# Norma\n\n## ANEXO I\n\n### 1.2 Requisitos\n')['nodes'];self.assertEqual([x['kind'] for x in n],['document','heading','annex','part']);self.assertEqual(n[-1]['parent'],n[-2]['id'])
 def test_ordinal(self):
  self.assertEqual(build('## Artículo primero.\n')['nodes'][-1]['kind'],'article')
 def test_prose(self):
  self.assertEqual(len(build('Según el artículo primero.\n1.2 Requisitos\n')['nodes']),1)
