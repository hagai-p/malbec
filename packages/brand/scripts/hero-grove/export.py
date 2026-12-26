import sys
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB'); P='/home/user/malbec/apps/web/public/brand/'
a.save(P+'hero-grove-v4.jpg',quality=86,optimize=True,progressive=True,subsampling=0)
a.crop((290,0,2162,1620)).resize((1290,1116),Image.LANCZOS).save(P+'hero-grove-v4-phone.jpg',quality=84,optimize=True,progressive=True)
