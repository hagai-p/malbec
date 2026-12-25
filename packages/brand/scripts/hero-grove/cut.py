import cv2,numpy as np
i=cv2.imread('hero-5.jpg')[650:1620,0:1300]
# hand outlines (crop coords) of single bunches
P={'A':[(335,628),(372,612),(420,615),(445,645),(438,700),(432,745),(428,800),(405,850),(372,872),(350,850),(340,790),(326,720),(320,665)],
'B':[(455,640),(490,575),(530,565),(553,590),(548,640),(540,700),(552,760),(580,830),(598,890),(598,945),(570,945),(530,925),(500,880),(488,820),(470,775),(438,745),(440,690)],
'C':[(560,640),(600,600),(640,592),(672,625),(686,670),(676,735),(684,800),(668,835),(625,868),(595,858),(585,815),(590,765),(560,730),(545,690)],
'D':[(795,580),(830,570),(870,580),(898,605),(892,650),(880,690),(850,725),(820,732),(802,705),(806,650)]}
lab=cv2.cvtColor(cv2.GaussianBlur(i,(0,0),2),cv2.COLOR_BGR2LAB).astype(int)
tiles=[]
for k,p in P.items():
    poly=np.zeros(i.shape[:2],np.uint8);cv2.fillPoly(poly,[np.array(p)],255);poly=cv2.dilate(poly,np.ones((13,13)))
    m=np.full(i.shape[:2],cv2.GC_BGD,np.uint8)
    g=(lab[...,2]<137)&(lab[...,0]>18)
    m[poly>0]=cv2.GC_PR_BGD; m[(poly>0)&g]=cv2.GC_PR_FGD
    core=cv2.erode(poly,np.ones((45,45)));m[(core>0)&g]=cv2.GC_FGD
    cv2.grabCut(i,m,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    a=((m==1)|(m==3)).astype(np.uint8)*255
    a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(15,15)));a=cv2.morphologyEx(a,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(11,11)))
    n,l,s,_=cv2.connectedComponentsWithStats(a);a=(l==1+np.argmax(s[1:,4])).astype(np.uint8)*255
    a=cv2.erode(a,np.ones((3,3)));a=cv2.GaussianBlur(a,(0,0),1.2)
    x,y,w,h=cv2.boundingRect((a>8).astype(np.uint8));c=np.dstack([i,a])[y:y+h,x:x+w];cv2.imwrite(f'gr_{k}.png',c);print(k,w,h)
    t=np.full((400,220,3),(90,170,150),np.uint8);A=c[...,3:]/255.;t[:h,:w]=c[...,:3]*A+t[:h,:w]*(1-A);tiles.append(t)
cv2.imwrite('cut.png',np.hstack(tiles))
