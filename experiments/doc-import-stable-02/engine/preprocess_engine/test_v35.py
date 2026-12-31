import unittest, fitz
from layout import reading_order,inspect_page
class LayoutTests(unittest.TestCase):
 def test_columns(self):
  lines=[((x,y,x+80,y+10),str(x)+':'+str(y),[],0) for y in (50,70,90) for x in (20,320)]
  result,changed=reading_order(lines,600)
  self.assertTrue(changed); self.assertEqual([x[1] for x in result],['20:50','20:70','20:90','320:50','320:70','320:90'])
 def test_single(self):
  lines=[((20,y,500,y+10),'text',[],0) for y in (50,70,90)]
  self.assertEqual(reading_order(lines,600),(lines,False))
 def test_table(self):
  d=fitz.open(); p=d.new_page()
  for x in (50,150,250): p.draw_line((x,50),(x,110))
  for y in (50,80,110): p.draw_line((50,y),(250,y))
  for x,y,t in [(60,70,'A'),(160,70,'B'),(60,100,'C'),(160,100,'D')]: p.insert_text((x,y),t)
  tables,_,_=inspect_page(p); self.assertEqual(tables[0]['rows'],[['A','B'],['C','D']])
 def test_image(self):
  d=fitz.open(); p=d.new_page(); pix=fitz.Pixmap(fitz.csRGB,fitz.IRect(0,0,10,10),False); pix.clear_with(120); p.insert_image(fitz.Rect(20,20,60,60),pixmap=pix)
  _,images,_=inspect_page(p); self.assertEqual(len(images),1); self.assertTrue(images[0]['base64'])
