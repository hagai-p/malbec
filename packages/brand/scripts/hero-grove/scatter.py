# small bunches peeking out along the whole vineyard, shrinking with distance: scatter.py in out
import cv2,numpy as np,sys
rng=np.random.default_rng(11)
im=cv2.imread(sys.argv[1]).astype(np.float32);src=im.copy()
lab=cv2.cvtColor(cv2.GaussianBlur(src,(0,0),.9).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
L=lab[...,0];hp=L-cv2.GaussianBlur(L,(0,0),7)
S={k:cv2.imread(f'gr_{k}.png',-1).astype(np.float32) for k in 'ACD'}
for g in S.values(): g[...,:3]*=g[...,3:]/255
def bunch(cx,cy,hh,front,haze,br):
    k=rng.choice(list('AACCD'));g=S[k]
    if rng.random()<.5:g=g[:,::-1]
    h,w=g.shape[:2];s=hh/h;d=int(np.hypot(h,w)*s)+6
    fx,fy=cx-int(cx),cy-int(cy)
    M=cv2.getRotationMatrix2D((w/2,h/2),rng.uniform(-14,14),s);M[:,2]+=[d/2-w/2+fx,d/2-h/2+fy]
    pre=max(.15,min(1,s*1.0));gb=cv2.GaussianBlur(g,(0,0),max(.01,.42/s)) if s<.8 else g
    g=cv2.warpAffine(gb,M,(d,d),flags=cv2.INTER_LINEAR)
    x0,y0=int(cx)-d//2,int(cy)-d//2;sl=np.s_[y0:y0+d,x0:x0+d]
    if im[sl].shape[:2]!=(d,d):return
    a=g[...,3]/255;v=((np.arange(d)-d/2)/hh+.5)[:,None]
    # leaves in front: the brightest local leaves, and more of them near the top
    thr=front+np.clip((v-.1)/.4,0,1)*16
    f=np.clip((hp[sl]-thr)/4+.5,0,1);f=cv2.GaussianBlur(f,(0,0),.6)
    a=a*(1-f)*np.clip((v+.02)/.22,0,1)
    rgb=g[...,:3]/np.maximum(g[...,3:]/255,.05)*br*(.72+.28*np.clip(v/.5,0,1))[...,None]*np.array([.98,.98,1.1])
    loc=cv2.GaussianBlur(src[sl],(0,0),6);rgb=rgb*(1-haze)+loc*haze
    r=max(1,hh*.07);sh=cv2.GaussianBlur(np.roll(a,(int(r),-int(r)),(0,1)),(0,0),max(.6,hh*.06))*.4
    im[sl]*=(1-sh*(1-a))[...,None];im[sl]=im[sl]*(1-a[...,None])+rgb*a[...,None]
# 1. the long near row, all the way to its far end
X=[880,1000,1100,1200,1300,1380,1408];T=[960,945,950,985,1000,1008,1015];B=[1290,1290,1215,1178,1118,1062,1040]
pts=[];x=925.
while x<1400:
    t,b=np.interp(x,X,T),np.interp(x,X,B);h=b-t
    for _ in range(6):
        v=rng.uniform(.30,.86);hh=h*rng.uniform(.21,.30)*(1.1 if h<130 else 1);px=x+rng.uniform(-.5,.5)*hh;py=t+v*h
        if all(np.hypot(px-q[0],(py-q[1])*.8)>1.0*max(hh,q[2]) for q in pts): pts.append((px,py,hh))
    x+=h*.17
for px,py,hh in sorted(pts,key=lambda p:p[2]): bunch(px,py,hh,5,np.interp(px,[900,1400],[.02,.22]),np.interp(px,[900,1400],[1.05,1.3]))
# the older vines at the far left
for px,py,hh in [(28,872,25),(75,905,29),(118,868,22),(165,888,25),(205,862,19),(52,948,31),(238,893,20),(262,866,16)]: bunch(px,py,hh,7,.08,1.1)
# 2. the rows behind, up to the horizon
poly=np.zeros(L.shape,np.uint8);cv2.fillPoly(poly,[np.array([(560,868),(790,852),(1000,836),(1380,838),(1432,846),(1416,1000),(1395,1000),(1330,980),(1200,955),(1150,932),(1090,928),(1000,915),(900,905),(820,893),(700,880)])],1)
gl=cv2.GaussianBlur(lab,(0,0),3);fol=(poly>0)&(gl[...,2]>150)&(gl[...,0]>62)
ys,xs=np.where(fol);w=1/np.interp(ys,[836,900,1000],[3.4,7,13])**2;w/=w.sum();q=[]
for i in rng.choice(len(ys),1500,p=w,replace=False):
    y,x=ys[i],xs[i];hh=np.interp(y,[836,900,1000],[5,11.5,20])*rng.uniform(.8,1.2)
    if all(np.hypot(x-a,(y-b)*1.5)>1.75*max(hh,c) for a,b,c in q):q.append((x,y,hh))
for x,y,hh in sorted(q,key=lambda p:p[1]): bunch(x+.3,y+.3,hh,9,np.interp(y,[836,1000],[.25,.10]),1.35)
print(len(pts),len(q))
cv2.imwrite(sys.argv[2],im.clip(0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
i=im[820:1420,800:1500].clip(0,255).astype(np.uint8);cv2.imwrite('v1.png',cv2.resize(i,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC));cv2.imwrite('v2.png',im[750:1620,0:1600].clip(0,255).astype(np.uint8))
