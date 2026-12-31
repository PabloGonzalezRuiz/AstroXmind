import unittest
from preprocess_engine.boe import bookmark_key
class Matching(unittest.TestCase):
 def test_title(self): self.assertEqual(bookmark_key('TITULO I. Ingreso'),bookmark_key('TITULO I Ingreso'))
 def test_annex(self): self.assertEqual(bookmark_key('ANEXO. Glosario'),bookmark_key('ANEXO Glosario'))
 def test_unique(self): self.assertEqual(bookmark_key('CAPÍTULO UNICO.'),bookmark_key('CAPÍTULO UNICO'))
 def test_hyphen(self): self.assertEqual(bookmark_key('Sección 2.ª económico-financiero'),bookmark_key('Sección 2.ª económico- financiero'))
 def test_distinct(self): self.assertNotEqual(bookmark_key('Artículo 1. Objeto'),bookmark_key('Artículo 11. Objeto'))
