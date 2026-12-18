from PIL import Image,ImageDraw,ImageFilter
import random,math,numpy as np
random.seed(3)
r=random.random
w,h=2100,1450
a=np.zeros((h,w,3),dtype='uint8')
for i in range(3):a[:,:,i]=np.interp(np.arange(h)[:,None],[0,410,990,1450],[[135,204,237],[255,244,204],[255,191,159],[246,194,157]][0:0] or np.array([[135,204,237],[255,244,204],[255,191,159],[246,194,157]])[:,i])
im=Image.fromarray(a)
d=ImageDraw.Draw(im,'RGBA')
for i in range(50,0,-1):
 z=i*9
 d.ellipse((356-z,312-z,356+z,312+z),(255,248,185,10))
for i in range(18):
 x=r()*w;y=r()*850
 for _ in range(32):
  X=x+random.gauss(0,90);Y=y+random.gauss(0,22);z=r()*90
  d.ellipse((X-z,Y-z*.6,X+z,Y+z*.6),(255,253,239,24))
im=im.filter(ImageFilter.GaussianBlur(13));d=ImageDraw.Draw(im)
for i,col in enumerate(['#b99bd2','#8fa9ab','#89af72','#58895e']):
 for x in range(w):
  y=1030+i*78+92*math.sin(i*3+x*.003)
  d.line((x,y,x,h),col)
for i in range(3900):
 x=r()*w;y=1170+r()*343+80*math.sin(x*.002);z=(y-1060)*(.02+r()*.045)
 d.line((x,y,x+z,y+z*6),random.choice(['#436452','#779248','#b2c664']),3)
 if r()<.51:continue
 c=random.choice(['#fff7e9','#ffbc4a','#f99786','#eab7e9','#ab85d3'])
 for j in range(6):
  X=x+z*.73*math.sin(j*1.047);Y=y+z*.73*math.cos(j*1.047)
  d.ellipse((X-z*.52,Y-z*.52,X+z*.52,Y+z*.52),c)
 d.ellipse((x-z*.35,y-z*.35,x+z*.35,y+z*.35),'#da7839')
im.save('public/field.webp',quality=87)
