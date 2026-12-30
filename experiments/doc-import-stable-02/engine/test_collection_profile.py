import unittest
from preprocess_engine.boe import collection_profile
class CollectionProfile(unittest.TestCase):
 def test_native(self):
  self.assertTrue(collection_profile([[1,'§ 2. Constitución Española',1],[3,'Artículo 1.',1]]))
 def test_encoded_space(self):
  self.assertTrue(collection_profile([[1,'§ 7. Ley',1],[3,'Artículo€1. Objeto.',1]]))
 def test_generic(self):
  self.assertFalse(collection_profile([[1,'§ 1. Introducción',1],[2,'Capítulo 1',1]]))
