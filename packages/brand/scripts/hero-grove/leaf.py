import cv2,numpy as np
i=cv2.imread('hero-5.jpg')[650:1620,0:1300]
P={'1':[(135,395),(215,375),(268,372),(268,440),(262,520),(225,550),(165,510),(140,470),(160,440)],
'2':[(65,570),(120,560),(155,545),(162,600),(150,640),(110,625),(70,610)],
'3':[(80,725),(130,715),(180,690),(200,720),(232,750),(228,775),(185,820),(140,795),(100,780)],
'4':[(248,290),(300,270),(325,290),(350,350),(340,385),(300,360),(262,350)],
'5':[(12,775),(60,800),(120,810),(145,850),(150,890),(110,905),(70,925),(10,880),(30,840)]}
lab=cv2.cvtColor(cv2.GaussianBlur(i,(0,0),2),cv2.COLOR_BGR2LAB).astype(int);T=[]
for k,p in P.items():
    poly=np.zeros(i.shape[:2],np.uint8);cv2.fillPoly(poly,[np.array(p)],255);core=cv2.erode(poly,np.ones((41,41)));poly=cv2.dilate(poly,np.ones((9,9)))
    m=np.full(i.shape[:2],cv2.GC_BGD,np.uint8);g=lab[...,0]>70
    m[poly>0]=cv2.GC_PR_BGD;m[(poly>0)&g]=cv2.GC_PR_FGD;m[(core>0)&g]=cv2.GC_FGD
    cv2.grabCut(i,m,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    a=((m==1)|(m==3)).astype(np.uint8)*255;a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((7,7)));a=cv2.morphologyEx(a,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,9)))
    n,l,s,_=cv2.connectedComponentsWithStats(a);a=(l==1+np.argmax(s[1:,4])).astype(np.uint8)*255;a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3))),(0,0),1)
    x,y,w,h=cv2.boundingRect((a>8).astype(np.uint8));c=np.dstack([i,a])[y:y+h,x:x+w];cv2.imwrite(f'lf_{k}.png',c)
    t=np.full((220,200,3),(120,50,120),np.uint8);A=c[...,3:]/255.;t[:h,:w]=c[...,:3]*A+t[:h,:w]*(1-A);T.append(t)
cv2.imwrite('cut.png',np.hstack(T))
