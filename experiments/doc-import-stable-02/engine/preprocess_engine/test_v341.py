import unittest
from preprocess import Block,render
class V341(unittest.TestCase):
 def test_gaps(self):
  self.assertEqual(render([Block('list_item','Uno',marker='3.'),Block('list_item','Dos',marker='8.')]),'3\\. Uno\n\n8\\. Dos\n')
 def test_nested(self):
  self.assertEqual(render([Block('list_item','Sub',level=1,marker='4)')]),'  4\\) Sub\n')
 def test_alpha(self):
  self.assertEqual(render([Block('list_item','Sub',marker='b)')]),'b) Sub\n')
 def test_bullet(self):
  self.assertEqual(render([Block('list_item','Sub',marker='-')]),'\\- Sub\n')
