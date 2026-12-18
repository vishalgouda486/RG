from PIL import Image,ImageDraw,ImageFilter
import numpy as np,random,math
random.seed(12)
r=random.random
rng=np.random.default_rng(43)
for mobile in [False,True]:
 w,h=(1080,2160) if mobile else (2560,1500)
 y,x=np.mgrid[0:h,0:w].astype('f')
 x=x/w-.5;y/=h
 def noise(a,b):
  return np.array(Image.fromarray(rng.normal(size=(b,a)).astype('f')).resize((w,h),Image.Resampling.BICUBIC))
 cloud=sum(noise(i,i)*i**-.55 for i in (4,9,18,36,72,144,288,576))
 light=np.exp(-3*x*x)
 sky=6+light*(12*y+85*np.exp(-((y-.75)/.15)**2))+cloud*(6+30*y**3)
 sky+=np.exp(-((y-.78)/.14)**2)*noise(7,70)*6
 im=Image.fromarray(np.clip(sky,1,255).astype('uint8'))
 d=ImageDraw.Draw(im)
 def pine(a,b,z,c):
  lean=z*(r()-.5)*.12
  d.line((a,b,a+lean,b-z),c,max(1,int(z*.014)))
  for i in range(int(z*1.1)):
   t=r()*.88;X=a+lean*(1-t);Y=b-z+z*t
   l=z*(.02+t*.18)*(.3+.7*r())*random.choice([-1,1])
   d.polygon([(X,Y),(X+l,Y+abs(l)*(.2+r()*.6)),(X,Y+z*.054)],c)
 for k in range(5):
  val=[54,40,28,17,9][k]
  line=np.arange(w)/w
  ridge=sum(np.interp(line,np.linspace(0,1,i),rng.normal(size=i))*i**-.78 for i in (8,14,31,60,125,254,500,980))
  for a in range(w):
   u=abs(a/w-.49)*2
   b=h*(.714+.027*k-u**1.3*(.17-.012*k)+ridge[a]*(.13 if k<3 else .055))
   c=int(val*(1.25-.65*u))
   d.line((a,b,a,h),c)
   if k>1 and r()<.43:pine(a,b+2,h*(.002+.009*r())*(k-1)*(u+.25),c)
  if k<4:
   im=Image.fromarray(np.clip(np.asarray(im)+np.exp(-((y-.785+.055*abs(x))/.037)**2)*light*21,0,255).astype('uint8'));d=ImageDraw.Draw(im)
 H=int(.804*h)
 arr=np.asarray(im).astype('f')
 shift=noise(20,630)+noise(55,1000)
 wave=np.clip((y-.804)*6,0,1)
 refl=arr[np.clip((2*H-y*h+shift*wave*18).astype(int),0,h-1),np.arange(w)]
 lake=refl*.64+6+shift*4+np.exp(-(x/(.016+wave*.1))**2)*np.maximum(0,shift+.4)*69*(1-wave*.65)
 arr[H:]=lake[H:]
 im=Image.fromarray(np.clip(arr,1,255).astype('uint8'));d=ImageDraw.Draw(im)
 for side in (0,1):
  for a in range(int(w*.47)):
   u=a/w
   b=h*(.83+u*.5+.012*math.sin(23*u)+.001*r())
   X=abs(side*(w-1)-a)
   d.line((X,b,X,h),4)
   if r()<.65:d.line((X,b,X+12*r()-6,b-h*r()*.018),4,2)
   if u<.183 and r()<.036:pine(X,b+6,h*(.02+(.19-u)*r()*(2 if not mobile else 1.1)),4)
 arr=np.asarray(im)+rng.normal(size=(h,w))*2.2
 Image.fromarray(np.clip(arr,0,255).astype('uint8')).save('public/'+('portrait' if mobile else 'lake')+'.webp',quality=89)
