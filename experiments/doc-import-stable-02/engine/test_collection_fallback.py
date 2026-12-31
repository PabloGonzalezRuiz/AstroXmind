import unittest
from preprocess_engine.boe import heading_candidate
class Fallback(unittest.TestCase):
 def test_bold(self): self.assertTrue(heading_candidate('Disposición final segunda. Entrada en vigor.',[{'flags':16}],91))
 def test_reference(self): self.assertFalse(heading_candidate('Disposición final segunda. Entrada en vigor.',[{'flags':0}],91))
 def test_inline(self): self.assertFalse(heading_candidate('Artículo 1 del reglamento',[{'flags':16}],91))
 def test_indent(self): self.assertFalse(heading_candidate('Artículo 1. Objeto.',[{'flags':16}],140))
