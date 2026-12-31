import unittest,lab,copy,base64,hashlib,io,zipfile
from batch import item,plan
from tree_edit import check,operate
class Audit(unittest.TestCase):
 def test_source_mismatch(self):
  a=item('a.md',b'# A\n\nOriginal'); raw=b'# B\n\nDistinto';a['session']['original']=base64.b64encode(raw).decode();a['original_sha256']=hashlib.sha256(raw).hexdigest()
  with self.assertRaises(ValueError):plan([a])
 def test_report(self):
  a=lab.load('a.md',b'Hola');a['report']['warnings']=['alterado']
  with self.assertRaises(ValueError):lab.export(a,'root')
 def test_visual(self):
  a=lab.load('a.md',b'Hola');a['visual']['root']['visual_review']='false'
  with self.assertRaises(ValueError):check(a)
 def test_output_fields(self):
  a=lab.load('a.md',b'Hola');a['output']['extra']=True
  with self.assertRaises(ValueError):check(a)
 def test_legal_order(self):
  a=lab.load('a.md','# Artículo 1. Uno\n\nA\n\n# Artículo 2. Dos\n\nB'.encode())
  with self.assertRaises(ValueError):operate(a,'down',a['output']['nodes'][1]['id'])
 def test_extension(self):
  with self.assertRaises(ValueError):lab.load('a.exe',b'Hola')
 def test_zip_limit(self):
  b=io.BytesIO()
  with zipfile.ZipFile(b,'w',compression=zipfile.ZIP_DEFLATED) as z:z.writestr('large',b'0'*100_000_001)
  with self.assertRaises(ValueError):lab.load('a.docx',b.getvalue())
