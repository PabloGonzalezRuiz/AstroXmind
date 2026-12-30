import unittest
from pathlib import Path
from unittest.mock import patch
from lab import load,export
from batch import item
class Fix04(unittest.TestCase):
    def test_empty(self):
        for name,data in [('empty.txt',b'  '),('empty.md',b'\n')]:
            with self.assertRaisesRegex(ValueError,'sin texto'): load(name,data)
    def test_scan_opt_in(self):
        data=(Path(__file__).parent.parent/'benchmark/inputs/13-escaneo.pdf').read_bytes()
        with patch('ocr_local.recognize') as mock:
            with self.assertRaisesRegex(ValueError,'OCR local'): load('scan.pdf',data)
            mock.assert_not_called()
        result={'lines':[{'text':'Texto recuperado','bbox':(1,2,3,4)}],'review_required':True}
        with patch('ocr_local.recognize',return_value=result):
            x=load('scan.pdf',data,True,'spa'); self.assertIn('Texto recuperado',x['source']); self.assertTrue(x['ocr_config']['enabled']); export(x,'root')
    def test_invalid_config(self):
        with self.assertRaises(ValueError): load('a.txt',b'abc','true')
    def test_batch_empty(self):
        with self.assertRaises(ValueError): item('a.txt',b'')
