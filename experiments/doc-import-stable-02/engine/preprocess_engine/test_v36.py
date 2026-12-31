import unittest, fitz
from unittest.mock import patch
from pdf_generic import extract_pdf
class OCRTests(unittest.TestCase):
 def fixture(self):
  source=fitz.open(); p=source.new_page(); p.insert_text((50,80),'Texto de prueba',fontsize=24)
  d=fitz.open(); p=d.new_page(); p.insert_image(p.rect,pixmap=source[0].get_pixmap(dpi=150)); p=d.new_page(); p.insert_text((50,80),'Digital original'); return d
 def test_opt_in(self):
  with self.fixture() as d:
   b,w,r=extract_pdf(d); self.assertEqual([x.text for x in b],['Digital original']); self.assertFalse(r['ocr_pages'])
 def test_mixed(self):
  with self.fixture() as d:
   b,w,r=extract_pdf(d,ocr=True); self.assertEqual([x.text for x in b],['Texto de prueba','Digital original']); self.assertEqual(r['ocr_pages'][0]['page'],1); self.assertTrue(r['ocr_pages'][0]['review_required']); self.assertGreater(r['ocr_pages'][0]['mean_confidence'],0)
 def test_failure(self):
  with self.fixture() as d,patch('ocr_local.recognize',side_effect=OSError('unavailable')):
   b,w,r=extract_pdf(d,ocr=True); self.assertEqual(r['ocr_pages'][0]['status'],'failed'); self.assertEqual(b[0].text,'Digital original')
 def test_blank(self):
  with fitz.open() as d:
   d.new_page(); b,w,r=extract_pdf(d,ocr=True); self.assertFalse(r['ocr_pages']); self.assertFalse(b)
