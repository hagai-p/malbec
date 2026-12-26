import time
from PIL import Image
from realesrgan_ncnn_py import Realesrgan
im=Image.open('/home/user/malbec/packages/brand/assets/hero.png').convert('RGB').crop((0,338,1344,768))
r=Realesrgan(gpuid=-1,model=4,tilesize=200)
t=time.time(); out=Image.new('RGB',(1344*4,430*4)); 
for x in range(0,1344,336):
    a=max(0,x-16); b=min(1344,x+352); o=r.process_pil(im.crop((a,0,b,430))); out.paste(o.crop(((x-a)*4,0,(x-a)*4+1344,1720)),(x*4,0)); print(x,time.time()-t,flush=True)
out.save('sr2_tmp.png')
import os; os.rename('sr2_tmp.png','sr2.png')
