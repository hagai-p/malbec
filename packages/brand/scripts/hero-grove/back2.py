# Backdrop at 2880x1620: relit sky (one natural, unmirrored cloudscape) + both cities cut out along their roof line.
import numpy as np, cv2
from scipy.ndimage import gaussian_filter as G, map_coordinates as MC
W,H=2880,1620; KP=W/1344; hz=int(round((352-6)*KP)); XS=.537*W
S=cv2.imread('sr.png')[...,::-1].astype(np.float32)
# roof line: in each column, everything under the topmost sharp edge is city
g=G(S.mean(2),1.3); e=np.hypot(cv2.Sobel(g,cv2.CV_32F,1,0),cv2.Sobel(g,cv2.CV_32F,0,1)); E=(e>26).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(E,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)),8); base=set(np.unique(lab[1290:1400]))-{0}
keep=np.isin(lab,list(base)); keep[:540]=False
top=np.where(keep.any(0),keep.argmax(0),1400); yy=np.arange(S.shape[0])[:,None]; city=(yy>=top[None]).astype(np.float32); solid=city.copy(); solid[600:760,5010:5190]=1; city=cv2.morphologyEx(city,cv2.MORPH_OPEN,np.ones((9,5)))
np.save('city.npy',city.astype(np.uint8)); city[1404:,:340]=1
v=S*(.45+.55*city[...,None]); v[...,0]+=90*city; cv2.imwrite('mask_prev.jpg',cv2.resize(v[500:1500].clip(0,255),(1680,312),interpolation=cv2.INTER_AREA)[...,::-1])
# sky: large-scale light from the photo itself, mirrored round the sun; cloud detail from the whole unmirrored sky
q=4; s=cv2.resize(S,None,fx=1/q,fy=1/q,interpolation=cv2.INTER_AREA); c=cv2.resize(cv2.dilate(city,np.ones((25,25))),(s.shape[1],s.shape[0])); c[352:]=1; w=(1-c)[...,None]
def low(sig): return G(s*w,(sig,sig,0))/(G(w,(sig,sig,0))+1e-4)
L=low(38); X,Y=np.meshgrid(np.arange(W),np.arange(H)); up=(hz-Y)/hz
u=np.abs(X-XS)/W; lx=(30+u*np.where(X<XS,1150,980)); ly=352-np.clip(up,0,1)*330
T=np.stack([MC(L[...,k],[ly,lx],order=1,mode='nearest') for k in range(3)],-1); T=G(T,(18,60,0))
D=np.log(s.clip(4)/low(30).clip(4)); D=np.nan_to_num(D)
vy=np.where(up>.30,18+ (1-up)/.70*175, 18+175-0*up); # upper sky as shot
dA=np.stack([MC(D[...,k],[vy,X/W*1343],order=1) for k in range(3)],-1)
hi=S; lowS=cv2.resize(low(52).astype(np.float32),(S.shape[1],S.shape[0])); DH=np.log(S.clip(4)/lowS.clip(4))*(1-cv2.GaussianBlur(cv2.dilate(solid,np.ones((61,61))),(0,0),22).clip(0,1)[...,None]*1.0)
def samp(A,y,x): return np.stack([cv2.remap(A[...,k],x.astype(np.float32),y.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT) for k in range(3)],-1)
upc=np.clip(up,0,1); d1=samp(DH,4*(20+(1-upc)*205),X/W*5370)                       # broad clouds overhead
band=4*(30+((.52-upc)/.52).clip(0,1)*165); d2=samp(DH,band,((X*1.0+W*.37)%W)/W*5370) # the same kind of cloud, flattened by distance, low over the horizon
a=np.clip((upc-.26)/.22,0,1)[...,None]; b=(np.clip((.40-upc)/.18,0,1)*np.clip((upc-.015)/.07,0,1))[...,None]
edge=np.clip(np.minimum(((X+W*.37)%W),W-((X+W*.37)%W))/260.,0,1)[...,None]
sky=T*np.exp((d1*a*1.25+d2*b*edge*.9).clip(-1.1,.42)); sky*=(1-.22*np.clip((up-.45)/.55,0,1))[...,None]
r=np.hypot((X-XS)/W*1.0,(Y-hz)/W*1.7); glow=np.exp(-(r/.085))[...,None]; wide=np.exp(-(r/.26)**1.3)[...,None]
lum=(sky*np.array([.3,.55,.15])).sum(2,keepdims=True); rr=np.hypot((X-XS)/W*.80,(Y-hz)/W*1.55)
pts=[0,.03,.075,.14,.22,.34,.6]; cols=np.array([[255,226,150],[255,208,124],[253,180,98],[240,146,84],[220,118,84],[186,94,84],[130,66,76.]])
gold=np.stack([np.interp(rr,pts,cols[:,k]) for k in range(3)],-1)
t=np.clip((cv2.GaussianBlur(lum.astype(np.float32),(0,0),34)[...,None]-88)/62,0,1); t=t*t*(3-2*t)
tex=np.exp((d1*a*.95+d2*b*edge*.85)*np.array([.75,1.,1.25])*.9)                       # clouds: darker and rosier than the light behind them
sky=sky*(1-t)+gold*tex*t; sky=np.where(sky>225,225+(sky-225)*.5,sky)
d=np.hypot(X-XS,Y-(hz-15)); disc=1/(1+np.exp((d-26)/1.5)); strip=(.75*np.exp(-((Y-(hz-27)-3*np.sin(X/21.))/5.)**2))
m=(disc*(1-strip)*.95)[...,None]; sun=np.array([255,243,200.])-np.array([0,24,66.])*np.clip((Y-(hz-41))/56,0,1)[...,None]; sky=sky*(1-m)+sun*m
np.save('sky.npy',sky.astype(np.float32))
out=sky.copy()
def place(x0,x1,flip,k,ybase,yat,xat,fade):   # source columns x0..x1 (photo px), scaled k, source row ybase at yat
    a=S[:,int(x0*4):int(x1*4)]; m=city[:,int(x0*4):int(x1*4)]
    if flip: a,m=a[:,::-1],m[:,::-1]
    M=np.float32([[k/4,0,xat],[0,k/4,yat-ybase*k]]); m=cv2.GaussianBlur(m,(0,0),1.6)
    A=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),max(.1,1.7/k)),M,(W,H),flags=cv2.INTER_AREA); B=cv2.warpAffine(m,M,(W,H),flags=cv2.INTER_LINEAR)
    B=np.clip((B-.35)/.5,0,1)*fade
    near=np.exp(-np.abs(X-XS)/(.13*W)); hz_=np.clip(.10+.55*near+.34*np.exp(-((hz+10-Y)/70.).clip(0,9)),0,.80)[...,None]; air=G(sky,(25,60,0))*.80+np.array([225,140,92.])*.20
    hz_=hz_*.42; A=A*(1-hz_)+air*hz_; return A,B[...,None]
def full():   # the whole source photo, sharpened, mirrored so Buenos Aires is on the left
    S2=cv2.imread('sr2.png')[...,::-1].astype(np.float32); o=338*4; F=np.zeros((3072,5376,3),np.float32); F[:o]=S[:o]; F[1720:]=S2[1720-o:]; w=np.linspace(0,1,1720-o)[:,None,None]; F[o:1720]=S[o:1720]*(1-w)+S2[:1720-o]*w; return F[:,::-1]
np.save('sky.npy',sky.astype(np.float32))
city[:1404,:300]=0; A,B=place(0,622,False,KP,352,hz,722*KP,1.)
np.save('tlv.npy',np.dstack([A,B]).astype(np.float32))
P=full()[24:3048]; P=cv2.resize(cv2.GaussianBlur(P,(0,0),.7),(W,H),interpolation=cv2.INTER_AREA); np.save('plate.npy',P)
m=np.load('city.npy').astype(np.float32); m=np.vstack([m,np.ones((3072-1720,5376),np.float32)])[24:3048,::-1]; m=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA); np.save('roof.npy',m)
print('ok',hz)
