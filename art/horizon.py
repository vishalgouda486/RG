"""Original night sky, pink-city skyline and laid paper textures."""
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from random import Random
rng=np.random.default_rng(1111)
r=Random(1111)
def noise(n,w,h):
    return np.array(Image.fromarray(rng.normal(size=(n,n)).astype('f')).resize((w,h),3))
def picture(a):
    return Image.fromarray(np.clip(a,0,255).astype('uint8'))
w=h=1600
y,x=np.mgrid[0:h,0:w].astype('f')/w
f=sum(noise(2**i,w,h)*.72**i for i in range(2,11))
q=y+.72*x-.84+.13*f
mist=np.exp(-22*q*q)*np.maximum(0,.96+f*.95)
core=np.exp(-660*q*q)
space=np.stack([11+mist*46+core*10,12+mist*28+core*17,35+mist*70+core*24],2)
space[:,:,2]+=np.exp(-40*((x-.8)**2+(y-.6)**2))*35
im=picture(space)
d=ImageDraw.Draw(im,'RGBA')
for _ in range(38000):
    a,b=r.randrange(w),r.randrange(h)
    if r.random()<.23+mist[b,a]:
        d.point((a,b),(240,230,255,r.randrange(28,191)))
for _ in range(250):
    a,b=r.randrange(w),r.randrange(h)
    for z in range(10,0,-1):
        d.ellipse((a-z,b-z,a+z,b+z),(255,226,172,145//(z*z)))
im.save('public/galaxy.webp',quality=90)
sky=np.zeros((h,w,3))
for i,col in enumerate(zip([26,19,54],[89,57,98],[239,134,102],[255,188,102])):
    sky[:,:,i]=np.interp(y,[0,.51,.82,1],col)+f*6
im=picture(sky)
d=ImageDraw.Draw(im,'RGBA')
for k in range(3):
    base=1250+k*166
    c=['#985063','#5c3656','#2a1a34'][k]
    roof=['#ba676b','#91536a','#60344a'][k]
    def box(x,y,w,h,color):
        d.rectangle((x,y,x+w,y+h),color)
    def pavilion(a,b,t):
        box(a-t,b,2*t,450,c)
        for i in [-.65,0,.65]:
            x=a+t*i
            light=r.choice(['#fdc181','#d98957','#402545'])
            box(x-.18*t,b+t*.43,t*.36,t*.57,light)
            d.ellipse((x-.18*t,b+.16*t,x+.18*t,b+.73*t),light)
            box(x-1,b+.25*t,2,t*.77,c)
        d.ellipse((a-t*.83,b-t*1.14,a+t*.83,b+t*.51),c)
        box(a-t*1.13,b,t*2.26,5,roof)
        box(a-1,b-1.53*t,2,t*.44,roof)
        d.ellipse((a-4,b-t*1.31,a+4,b-t*1.31+8),roof)
        box(a-t,b+1.1*t,t*2,3,roof)
    a=-5
    while a<w:
        b=base-r.randrange(30,170)
        t=r.randrange(55,175)
        box(a,b,t,600,c)
        box(a-4,b,t+8,5,roof)
        if r.random()<.45:pavilion(a+t/2,b-64,min(39,t*.39))
        for i in range(10,t-10,17):
            for j in range(b+22,min(h,base+110),33):
                if r.random()<.58:
                    box(a+i,j,5,11,r.choice(['#ffc774','#bf7372','#f6a456']))
        a+=t-1
im.save('public/city.webp',quality=89)
arr=225+noise(12,480,480)*4+noise(450,480,480)*8
im=picture(arr)
d=ImageDraw.Draw(im)
for i in range(1700):
    a,b=r.randrange(480),r.randrange(480)
    d.line((a,b,a+r.randrange(-9,10),b+r.randrange(-4,5)),r.randrange(199,251))
im.save('public/fibre.webp',quality=90)
