import unittest,tempfile,hashlib
from pathlib import Path
from preprocess import write_conversion,convert
class Audit(unittest.TestCase):
 def test_source_protected(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.md';p.write_text('original');self.assertRaises(ValueError,write_conversion,p,p);self.assertEqual(p.read_text(),'original')
 def test_existing_report(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.txt';p.write_text('original');o=Path(t)/'b.md';o.with_suffix('.json').write_text('keep');self.assertRaises(FileExistsError,write_conversion,p,o);self.assertFalse(o.exists())
 def test_hash(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'a.txt';p.write_text('original');o=Path(t)/'b.md';r=write_conversion(p,o);self.assertEqual(r['output_sha256'],hashlib.sha256(o.read_bytes()).hexdigest())
 def test_excluded(self):
  p=Path(__file__).parent/'fixtures'/'BOE-A-2015-10565-consolidado.pdf';m,r=convert(p);d=r['details'];self.assertEqual(d['removed'],len(d['excluded_margin_lines']));self.assertTrue(d['excluded_index_lines']);self.assertEqual(d['counts']['Artículo'],133)
