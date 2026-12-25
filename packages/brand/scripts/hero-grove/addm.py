# marinas into the picture: addm.py base out
import cv2,numpy as np,sys
o=cv2.imread(sys.argv[1]).astype(np.float32);rng=np.random.default_rng(4)
def ld(f):
    a=cv2.imread(f,-1).astype(np.float32);al=a[...,3:]/255;a=np.dstack([a[...,:3]*al,al*255]);a=cv2.resize(a,(720,220),interpolation=cv2.INTER_AREA);return a
Y0,X0=640,1240;sl=np.s_[Y0:Y0+220,X0:X0+720];Y,X=np.mgrid[Y0:Y0+220,X0:X0+720].astype(np.float32)
r=o[sl].copy()
# a grassy bank carries the shore from the quay down to the vines
src=o[:, :].copy();mx=X-180;bank=cv2.remap(src,mx.astype(np.float32),Y,cv2.INTER_LINEAR)
n=cv2.GaussianBlur(rng.standard_normal((220,1)).astype(np.float32),(1,0),0,sigmaY=2.5) if 0 else np.repeat(cv2.GaussianBlur(rng.standard_normal((220,40)).astype(np.float32),(0,0),2.2)[:,:1]*14,720,1)
edge=np.interp(Y,[798,806,818,830,842],[1398,1406,1420,1440,1466])+n
m=1/(1+np.exp(-(edge-X)/.9));m*=np.clip((X-1285)/40,0,1)*np.clip((Y-797)/3,0,1)/(1+np.exp((Y-np.interp(X,[1330,1372],[827,836.5]))/.9));m=m[...,None]
dk=1-.35*np.exp(-((edge-X)/5.)**2)[...,None];r=r*(1-m)+bank*dk*m
# grade: right side sits in the haze of Tel Aviv
def grade(a):
    al=a[...,3:]/255;c=a[...,:3]/np.maximum(al,1e-3)
    R=np.clip((X-1650)/60,0,1)[...,None]
    left=c*np.array([.72,.83,.97]);left=left+(left-120)*.15
    air=np.array([118,158,212.]);right=(c*np.array([1.,1.,1.])+(c-140)*.15)*.74+air*.26
    return (left*(1-R)+right*R).clip(0,255),al,R
# reflection, broken by the swell
f=ld('ma1.png');w=cv2.GaussianBlur(rng.standard_normal((220,720)).astype(np.float32),(0,0),sigmaX=9,sigmaY=.9);w/=w.std()
dep=(Y-741).clip(0);f=cv2.remap(f,(X-X0+w*(.4+dep*.022)).astype(np.float32),Y-Y0,cv2.INTER_LINEAR);f=cv2.GaussianBlur(f,(0,0),sigmaX=.7,sigmaY=1.5)
c,al,R=grade(f);al=al*(.42-.08*R)*(1-m)*np.clip(1-m,0,1);r=r*(1-al)+c*.82*al
c,al,_=grade(ld('ma0.png'));r=r*(1-al)+c*al
r+=rng.normal(0,1.6,(220,720,1))*(al>0.02)
o[sl]=r;cv2.imwrite(sys.argv[2],o.clip(0,255).astype(np.uint8))
