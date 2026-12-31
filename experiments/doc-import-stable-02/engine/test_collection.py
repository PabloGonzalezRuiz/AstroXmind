import unittest,fitz
from collection import boundaries
class CollectionTest(unittest.TestCase):
 def test_coverage(self):
  with fitz.open() as d:
   for text in ['Cover','§ 1','body','§ 2']:
    d.new_page().insert_text((50,50),text)
   d.set_toc([[1,'§ 1. First',2],[1,'§ 2. Second',4]])
   self.assertEqual([(s['first'],s['last']) for s in boundaries(d)],[(1,1),(2,3),(4,4)])
 def test_missing_marker(self):
  with fitz.open() as d:
   d.new_page();d.new_page();d.set_toc([[1,'§ 1. First',1],[1,'§ 2. Second',2]])
   with self.assertRaises(ValueError):boundaries(d)
