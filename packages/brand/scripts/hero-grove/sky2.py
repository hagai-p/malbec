# the photographed clouds, where they stood above each city, laid over the soft evening light
import numpy as np, cv2
W,H=2880,1620; KP=W/1344; hz=741; XS=.537*W
G=lambda a,s: cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
S=cv2.imread('sr.png')[...,::-1].astype(np.float32); c=np.load('city.npy').astype(np.float32); q=4
s=cv2.resize(S,None,fx=1/q,fy=1/q,interpolation=cv2.INTER_AREA); m=cv2.resize(cv2.dilate(c,np.ones((29,29))),(s.shape[1],s.shape[0])); m[350:]=1; m[222:305,860:877]=1; w=(1-m)[...,None]
def low(sg): n=G(s*w,sg); d=G(w[...,0],sg)[...,None]; return n/(d+1e-3)
def fill(a,w):                                        # carry the surrounding sky in behind the buildings, coarse to fine
    if min(a.shape[:2])<6: return a*w+(a*w).sum((0,1))/(w.sum()+1e-6)*(1-w)
    n=cv2.resize((a*w),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); d=cv2.resize(w[...,0],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)[...,None]
    lo=fill(n/np.maximum(d,1e-4),np.clip(d*2,0,1)); return a*w+cv2.resize(lo,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_CUBIC)*(1-w)
w=G(cv2.erode(w[...,0],np.ones((5,5))),1.2)[...,None]; F=fill(s,w).clip(3,255).astype(np.float32); L=G(F,75)                       # sky continued behind the buildings
D=np.log(F.clip(6)/L.clip(6)); far=cv2.resize(m,(s.shape[1],s.shape[0])); hole=G(cv2.erode(m,np.ones((9,9))),5)[...,None]; 
pole=np.zeros_like(c); pole[888:1220,3420:3530]=1; Dh=np.log(S.clip(6)/G(S,5).clip(6)); Dh*=(1-G(np.maximum(cv2.dilate(c,np.ones((41,41))),pole),9).clip(0,1))[...,None]    # finest detail, clear of the roofs
Y,X=np.mgrid[0:H,0:W].astype(np.float32); ys=(Y/KP+6).clip(0,345)
def at(A,xs,k): return np.stack([cv2.remap(A[...,i].astype(np.float32),(xs*k).astype(np.float32),(ys*k).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT) for i in range(3)],-1)
xl=1344-X/KP; xr=np.abs(X/KP-722); t=np.clip((X/KP-600)/190,0,1); t=(t*t*(3-2*t))[...,None]
d=at(D,xl,1)*(1-t)+at(D,xr,1)*t; dh=at(Dh,xl,4)*(1-t)+at(Dh,xr,4)*t; tone=at(L,xl,1)*(1-t)+at(L,xr,1)*t
old=np.load('sky_v1.npy'); base=G(old,70); r=np.hypot((X-XS)/W,(Y-hz)/W*1.6)
side=np.clip((r-.13)/.25,0,1)[...,None]; base=np.exp(np.log(base.clip(4))*(1-.42*side)+np.log(G(tone,60).clip(4))*.42*side)
near=np.clip((r-.03)/.12,0,1)[...,None]; lh=(.3+.7*np.clip((hz-70-Y)/150,0,1))[...,None]; o=base*np.exp((d*1.25*near*lh*np.array([.85,1.,1.1])+dh*.8*near).clip(-1.,.55)); o=np.where(o>222,222+(o-222)*.45,o)
k=np.exp(-(np.hypot(X-XS,Y-(hz-15))/55)**4)[...,None]; o=o*(1-k)+old*k                     # the small sun stays as approved
np.save('sky.npy',o.astype(np.float32)); cv2.imwrite('v1.png',cv2.resize(o[:760,:,::-1],(1440,380)).clip(0,255).astype(np.uint8))
