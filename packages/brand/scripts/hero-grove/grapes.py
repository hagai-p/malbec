# adds bunches higher in the vines so they are seen in every crop: grapes.py in out
import cv2,numpy as np,sys
full=cv2.imread(sys.argv[1]).astype(np.float32);Y0=650
o=full[Y0:1620,:1300].copy();c=o.copy();H,W=o.shape[:2]
lab=cv2.cvtColor(cv2.GaussianBlur(o,(0,0),1.5).astype(np.uint8),cv2.COLOR_BGR2LAB)
leaf=((lab[...,0]>88)&(lab[...,2]>150)).astype(np.uint8)*255
leaf=cv2.morphologyEx(leaf,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,9)));leaf=cv2.morphologyEx(leaf,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(13,13)))
leaf=cv2.GaussianBlur(leaf,(0,0),1.3)/255.
# bunch, centre x, top y, scale, flip, rotation, brightness, share of the bunch tucked behind leaves
L=[('D',838,385,.95,1,-5,1.05,.3),
('C',735,322,.80,1,4,1.02,.28),('A',618,342,.95,1,-5,1.06,.28),('B',500,300,.86,1,3,1.04,.26),('C',395,335,.92,0,-6,1.0,.28),
('A',152,350,.90,0,5,.95,.28),('C',62,385,.82,1,-3,.92,.28)]
# leaves laid over the tops: leaf, centre x, centre y, scale, flip, rotation, brightness
F=[('3',842,402,.62,0,10,1.3),('5',745,392,.72,1,-20,1.25),
('4',700,382,.8,0,35,1.2),('3',622,392,.95,1,15,1.2),('5',560,372,.8,0,-10,1.15),('1',402,372,.72,1,25,1.15),('4',355,392,.8,1,-25,1.15),('2',470,350,.9,1,30,1.2),
('3',160,366,.85,1,-12,1.15),('5',66,392,.8,0,15,1.1)]
def put(fn,cx,ty,s,f,r,centre=False):
    g=cv2.imread(fn,-1).astype(np.float32);g[...,:3]*=g[...,3:]/255
    if f:g=g[:,::-1]
    h,w=g.shape[:2];d=int(np.hypot(h,w)*s)+8
    M=cv2.getRotationMatrix2D((w/2,h/2),r,s);M[:,2]+=[d/2-w/2,d/2-h/2]
    g=cv2.warpAffine(g,M,(d,d),flags=cv2.INTER_AREA if s<.6 else cv2.INTER_CUBIC).clip(0,255)
    if centre: ty-=d//2
    else:
        ys=np.where(g[...,3].max(1)>20)[0];g=g[ys[0]:ys[-1]+1]
    h=g.shape[0];O=np.zeros((H,W,4),np.float32);x0=cx-d//2;sx=max(0,-x0);O[ty:ty+h,x0+sx:x0+d]=g[:,sx:]
    return O,h
for k,cx,ty,s,f,r,br,t in L:
    L4,h=put(f'gr_{k}.png',cx,ty,s,f,r)
    a=L4[...,3]/255;rgb=L4[...,:3]
    v=((np.arange(H)-ty)/h)[:,None]
    keep=np.clip((t+.12-v)/.12,0,1)*leaf            # leaves stay in front of the top of the bunch
    shade=.62+.38*np.clip((v-.05)/.4,0,1)           # shadow under the leaves
    rgb=rgb*shade[...,None]*br*np.array([.95,1.0,1.07])
    sh=cv2.GaussianBlur(np.roll(a,(10,-9),(0,1)),(0,0),11)*.55   # shadow cast on the leaves behind
    c*=(1-sh*(1-a))[...,None]
    m=(1-keep)
    # restore front leaves untouched, bunch elsewhere
    c=(c*(1-a[...,None])+rgb)*m[...,None]+c*(1-m[...,None])
for k,cx,cy,s,f,r,br in F:
    L4,_=put(f'lf_{k}.png',cx,cy,s,f,r,True);a=L4[...,3]/255
    sh=cv2.GaussianBlur(np.roll(a,(int(16*s),int(-8*s)),(0,1)),(0,0),8*s)*.6
    c*=(1-sh*(1-a))[...,None];c=c*(1-a[...,None])+(L4[...,:3]*br*np.array([.95,1.,1.03])).clip(0,255)
full[Y0:1620,:1300]=c
cv2.imwrite(sys.argv[2],full.clip(0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95]);cv2.imwrite('v1.png',c.clip(0,255))
