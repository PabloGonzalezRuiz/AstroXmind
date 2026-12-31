import unittest
from layout import reading_order
class Fix02(unittest.TestCase):
 def lines(self):
  return [((x,y,x+120,y+10),f'Column text {x} {y}',[],0) for y in (50,80) for x in (45,320)]
 def test_two_lines(self):
  a=self.lines(); b,c=reading_order(a,600); self.assertTrue(c); self.assertEqual(b,[a[0],a[2],a[1],a[3]])
 def test_table(self):
  a=self.lines(); self.assertEqual(reading_order(a,600,[{'bbox':(0,0,600,100)}]),(a,False))
 def test_short_labels(self):
  a=[(b,'Label',s,i) for b,t,s,i in self.lines()]; self.assertEqual(reading_order(a,600),(a,False))
 def test_spanning(self):
  a=self.lines(); h=((20,10,580,30),'Heading',[],0); b,c=reading_order([h]+a,600); self.assertTrue(c); self.assertEqual(b,[h,a[0],a[2],a[1],a[3]])
