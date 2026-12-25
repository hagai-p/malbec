import sys, numpy as np, cv2
W,H=2880,1620; KP=W/1344; hz=int(round(346*KP)); XS=.537*W; S=lambda x:x*KP; V=lambda y:(y-6)*KP
Y,X=np.mgrid[0:H,0:W].astype(np.float32); sky,tlv,P,roof=[np.load(f+'.npy') for f in ('sky','tlv','plate','roof')]; rng=np.random.default_rng(3)
def noise(sx,sy): n=cv2.GaussianBlur(rng.standard_normal((H,W)).astype(np.float32),(0,0),sigmaX=sx,sigmaY=sy); return n/n.std()
sig=lambda t:1/(1+np.exp(-t.clip(-50,50)))
# open sea: mirrored sky over blue-grey water, fine swell, broken glints under the sun
dep=(Y-hz).clip(0); ref=cv2.remap(cv2.GaussianBlur(sky,(0,0),sigmaX=30,sigmaY=8),X,(hz-5-dep*1.5).clip(0),cv2.INTER_LINEAR)
sw=np.where(dep<30,noise(11,.9),noise(17,1.5)); f=(.36+.26*np.clip(dep/90,0,1))[...,None]; sea=(ref*.84*(1-f)+np.array([66,80,112.])*f)*(1+.075*sw.clip(-2,2))[...,None]
path=np.exp(-((X-XS)/(30+dep*.75))**2); gl=(path*(.18+.82*sig((np.where(dep<30,noise(7,.9),noise(8,1.1))-.3)*3.)))[...,None]*.78; sea=sea*(1-gl)+np.array([255,208,136.])*gl
o=np.where((Y>=hz)[...,None],sea,sky)
# Tel Aviv with its own bay and beach; its water dissolves into the open sea on the left
a=tlv[...,3]; a=np.where(Y>=hz-1,a*np.clip((X-S(735))/S(95),0,1),a)[...,None]; o=o*(1-a)+tlv[...,:3]*a
# Buenos Aires and the fields, from the photo
cut=np.select([Y<V(300),Y<V(315),Y<V(330)],[S(602),S(612),S(624)],S(640)); left=roof*sig((cut-X)/.8)
crest=V(397)+1.6*noise(14,14)+S(1.2)*np.sin(X/37.); m=np.maximum(left,sig((Y-crest)/1.2))[...,None]
lum=P.mean(2,keepdims=True); o=o*(1-m)+P*m
# grove
g=cv2.imread(sys.argv[1],-1).astype(np.float32); g/=257. if g.max()>300 else 1; g=cv2.resize(g,(W,H),interpolation=cv2.INTER_AREA); al=g[...,3:]/255; R=g[...,2::-1]
mk=cv2.imread(sys.argv[1].replace('.png','_m.png'),-1).astype(np.float32); mk/=257. if mk.max()>300 else 1; mk=cv2.resize(mk,(W,H),interpolation=cv2.INTER_AREA)[...,1]/255
# soil under the trees: the photographed path, tiled outwards row by row, carrying the rendered shadows
yr=np.arange(H); xr=np.interp(yr,[838,1040,1060,1280,1560,1620],[1440,1447,1452,1645,1930,1985])[:,None]; c0=1437.; w_=xr-c0; u=np.abs(((X-c0)/w_+1)%4-2)-1; tx=cv2.remap(P,(c0+u*w_*.96).astype(np.float32),Y,cv2.INTER_LINEAR)
Ym=np.where(Y<1057,1057+(1057-Y)*.8,Y); xm=np.interp(Ym[:,0],[1060,1280],[1452,1645])[:,None]-c0; tm=cv2.remap(P,(c0+u*xm*.9).astype(np.float32),Ym.astype(np.float32),cv2.INTER_LINEAR); wm=np.where(Y<1057,np.clip((Y-950)/95,0,1),np.clip((1062-Y)/5,0,1)*0)[...,None]; tx=tx*(1-wm)+tm*wm   # the slope takes on the grain of the path, no hard line
sl=(R*np.array([.3,.55,.15])).sum(2); num=cv2.GaussianBlur((sl*mk).astype(np.float32),(0,0),2.5); den=cv2.GaussianBlur(mk,(0,0),2.5)+1e-3; q=num/den; ref=np.percentile(q[(mk>.9)&(Y>1100)],80); fac=np.clip(q/ref,.30,1.08)[...,None]
fac=np.where((Y<1075)[...,None],np.maximum(fac,.92-.35*np.clip((Y-1035)/40,0,1)[...,None]),fac); SO=tx*(.42+.58*fac); g0=np.clip((X-np.interp(Y,[840,940,1010,1060],[1440,1428,1420,1409]))/5,0,1)*np.clip((1500-X)/5,0,1)*np.clip((Y-841)/3,0,1)*np.clip((1075-Y)/14,0,1); o=o*(1-g0[...,None])+tx*g0[...,None]*.96   # last vine remnants beside the path
mk=np.clip(mk/np.maximum(al[...,0],1e-3),0,1)[...,None]
sh=cv2.GaussianBlur(al[...,0],(0,0),sigmaX=26,sigmaY=16); sh=cv2.warpAffine(sh,np.float32([[1,0,-16],[0,1,22]]),(W,H)); o*=(1-.12*sh*np.clip((Y-V(470))/90,0,1))[...,None]
x=(R/255).clip(0,1); x=x+.30*(x*x*(3-2*x)-x); R=x*255*np.array([1.02,1.02,.84]); far=np.clip((V(470)-Y)/S(75),0,1)[...,None]*al; R=R*(1-.12*far)+np.array([150,120,52.])*.12*far
R=R*(1-mk)+SO*mk; o=o*(1-al)+R*al
# evening light over the horizon, gentle
sp=np.exp(-(((X-XS)/(.20*W))**2+((Y-hz)/(.075*H))**2))[...,None]*.17; o=255-(255-o.clip(0,255))*(1-sp*np.array([1,.68,.30]))
v=1-.12*(np.hypot((X/W-.5)/.72,(Y/H-.50)/.80).clip(.6,1.2)-.6)[...,None]; o=(o*v).clip(0,255)+rng.normal(0,1.5,(H,W,1))
cv2.imwrite(sys.argv[2],o.clip(0,255).astype(np.uint8)[...,::-1],[1,93])
