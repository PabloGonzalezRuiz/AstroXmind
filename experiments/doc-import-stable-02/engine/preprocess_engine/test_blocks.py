import unittest
from preprocess import Block,normalize,render
class Blocks(unittest.TestCase):
 def test_newlines(self): self.assertEqual(normalize([Block('paragraph','a\r\nb')])[0].text,'a\nb')
 def test_literal_number(self): self.assertEqual(render([Block('plain','7. texto')]),'7\\. texto')
 def test_markdown_passthrough(self): self.assertEqual(render([Block('markdown','# A\n')]),'# A\n')
 def test_order(self): self.assertEqual(render([Block('heading','A',2),Block('paragraph','B')]),'## A\n\nB\n')
 def test_table(self): self.assertIn('a\\|b',render([Block('table',rows=(('a|b','c'),))]))
 def test_idempotent(self):
  b=[Block('paragraph','a\r\nb',source='page:1')]; self.assertEqual(normalize(normalize(b)),normalize(b))
