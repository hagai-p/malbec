# marinas.py: region x 1240..1960, y 640..860 of the 2880 picture, 4x. args: mirror(0/1) out.png
import bpy,math,random,sys
from mathutils import Matrix,Vector
mir=int(sys.argv[1]);out=sys.argv[2]
bpy.ops.wm.read_factory_settings(use_empty=True);D=bpy.data;C=bpy.context;sc=C.scene
F=2240.;HZ=741.;CAM=20.
def P(x,y,z=0.):   # picture point on the water -> world
    d=F*CAM/(y-HZ); return Vector(((x-1440)/F*d,d,z))
def mat(n,c,r=.5,e=None):
    m=D.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r
    if e:b.inputs['Emission Color'].default_value=(*e[:3],1);b.inputs['Emission Strength'].default_value=e[3]
    return m
WH=mat('wh',(.78,.75,.70),.35);NV=mat('nv',(.05,.08,.16),.3);GL=mat('gl',(.03,.04,.05),.1);MA=mat('ma',(.62,.60,.56),.35);BL=mat('bl',(.07,.14,.30),.7);CR=mat('cr',(.70,.62,.50),.7)
WD=mat('wd',(.30,.23,.17),.8);ST=mat('st',(.42,.36,.30),.9);RF=mat('rf',(.20,.17,.17),.7);TR=mat('tr',(.62,.54,.43),.8);LT=mat('lt',(.9,.6,.3),.3,(1,.50,.16,.8));RK=mat('rk',(.50,.43,.36),.95);RD=mat('rd',(.35,.06,.05),.5);WN=mat('wn',(.06,.05,.05),.2)
class M:
    def __init__(s): s.v=[];s.f=[];s.m=[];s.ms=[]
    def add(s,v,f,m):
        o=len(s.v);s.v+=v
        if m not in s.ms:s.ms.append(m)
        s.f+=[tuple(i+o for i in q) for q in f];s.m+=[s.ms.index(m)]*len(f)
    def box(s,x0,x1,y0,y1,z0,z1,m,tx=0,ty=0):
        s.add([(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0+tx,y0+ty,z1),(x1-tx,y0+ty,z1),(x1-tx,y1-ty,z1),(x0+tx,y1-ty,z1)],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    def cyl(s,x,y,z0,z1,r0,r1,m,n=10):
        v=[(x+r*math.cos(6.2832*i/n),y+r*math.sin(6.2832*i/n),z) for z,r in((z0,r0),(z1,r1)) for i in range(n)]
        s.add(v,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n,2*n))],m)
    def rod(s,a,b,r,m):
        a,b=Vector(a),Vector(b);d=(b-a).normalized();u=d.orthogonal().normalized();w=d.cross(u);n=5
        s.add([tuple(p+(u*math.cos(6.2832*i/n)+w*math.sin(6.2832*i/n))*r) for p in(a,b) for i in range(n)],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m)
    def ball(s,x,y,z,r,m,n=12):
        v=[(x+r*math.sin(math.pi*j/n)*math.cos(6.2832*i/n),y+r*math.sin(math.pi*j/n)*math.sin(6.2832*i/n),z+r*math.cos(math.pi*j/n)) for j in range(n+1) for i in range(n)]
        s.add(v,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(n) for i in range(n)],m)
    def put(s,loc,rot=0,k=1.):
        me=D.meshes.new('m');me.from_pydata(s.v,[],s.f);[me.materials.append(q) for q in s.ms];me.polygons.foreach_set('material_index',s.m)
        o=D.objects.new('o',me);T=Matrix.Translation(loc)@Matrix.Rotation(rot,4,'Z')@Matrix.Scale(k,4)
        if mir:T=Matrix.Scale(-1,4,(0,0,1))@T
        o.matrix_world=T;sc.collection.objects.link(o);return o
def hull(m,L,B,H,c):
    S=[(-.5,.72,1.),(-.3,.92,.96),(0,1.,.95),(.25,.80,1.02),(.42,.36,1.12),(.5,.03,1.2)];v=[]
    for t,b,h in S:
        y=b*B/2;v+=[(t*L,-y,h*H),(t*L,-y*.82,H*.15),(t*L*.97,-y*.45,-.35),(t*L*.97,y*.45,-.35),(t*L,y*.82,H*.15),(t*L,y,h*H)]
    f=[(i*6+j,i*6+6+j,i*6+7+j,i*6+1+j) for i in range(5) for j in range(5)];m.add(v,f+[(0,1,2,3,4,5)],c)
    m.add([p for i in range(6) for p in(v[i*6],v[i*6+5])],[(i*2,i*2+1,i*2+3,i*2+2) for i in range(5)],WH)
def sail(R,thick):
    L=R.uniform(9,14);B=L*.3;H=L*.105;m=M();hull(m,L,B,H,R.choice([WH,WH,WH,NV]));m.box(-L*.12,L*.2,-B*.27,B*.27,H*.95,H*1.65,WH,.5,.15);m.box(-L*.08,L*.16,-B*.28,B*.28,H*1.2,H*1.45,GL,.4,.12)
    h=L*R.uniform(1.22,1.42);x=L*.06;t=thick
    m.cyl(x,0,H,H+h,.09*t,.07*t,MA,6);m.rod((x,0,H+1.5),(x-L*.40,0,H+1.35),.10*t,MA);m.rod((x-.3,0,H+1.85),(x-L*.38,0,H+1.65),.20*t,R.choice([BL,BL,WH,RD,CR]))
    m.rod((x,0,H+h*.98),(L*.49,0,H*1.2),.022*t,MA);m.rod((x,0,H+h),(-L*.49,0,H),.02*t,MA);m.rod((x,-B*.28,H+h*.6),(x,B*.28,H+h*.6),.05*t,MA)
    pass
    if R.random()<.5:m.rod((x+.3,0,H+h*.93),(L*.47,0,H*1.4),.11*t,WH)
    return m
def motor(R):
    L=R.uniform(10,15);B=L*.3;H=L*.13;m=M();hull(m,L,B,H,WH);m.box(-L*.36,L*.20,-B*.38,B*.38,H,H*1.75,WH,.7,.1);m.box(-L*.30,L*.17,-B*.385,B*.385,H*1.22,H*1.55,GL,.6,.08)
    m.box(-L*.28,L*.06,-B*.32,B*.32,H*1.75,H*2.35,WH,.6,.15);m.box(-L*.24,L*.05,-B*.325,B*.325,H*1.95,H*2.2,GL,.5,.1);m.rod((-L*.1,0,H*2.3),(-L*.16,0,H*3.2),.07,MA);return m
R=random.Random(5)
# ---- Buenos Aires: yacht club on its terrace, pontoons, moored yachts
def bldg():
    m=M()
    m.box(-15,13,-7,7,-.5,2.6,ST);m.box(-15.3,13.3,-7.3,7.3,2.6,2.9,TR)                       # terrace
    for i in range(29):m.box(-15+i,-14.85+i,-7.2,-7.05,2.9,3.8,CR)
    m.box(-15,13,-7.25,-7.0,3.8,3.95,CR)
    m.box(-13,3.5,-4.5,5,2.9,10.2,CR);m.box(-13.4,3.9,-4.9,5.4,10.2,10.7,TR);m.box(-13,3.5,-4.5,5,10.7,13.4,RF,1.3,1.8)   # long body, roof
    for i in range(7):
        x=-12+i*2.2;m.box(x,x+1.15,-4.6,-4.4,3.5,6.2,WN);m.box(x,x+1.15,-4.6,-4.4,7.2,9.4,WN if i not in(2,5) else LT);m.box(x-.15,x+1.3,-4.75,-4.5,6.95,7.15,TR)
    for i in range(3):m.box(-10.5+i*4.6,-9.2+i*4.6,-4.0,-2.6,11.0,12.7,CR);
    m.box(4,9,-3.6,2.4,2.9,17,CR)                                                             # tower with corner buttresses
    for a in(4,9):
        for b in(-3.6,2.4):m.box(a-.55,a+.55,b-.55,b+.55,2.9,18.4,TR,.12,.12)
    m.box(3.5,9.5,-4.1,2.9,17,17.6,TR)
    for z in(5,9,13):m.box(5.7,7.3,-3.72,-3.55,z,z+2.4,WN if z!=13 else LT);m.box(8.9,9.12,-1.4,.2,z,z+2.4,WN)
    m.cyl(6.5,-.6,17.6,21.6,2.2,2.0,CR,16);m.cyl(6.5,-.6,21.6,22.1,2.5,2.5,TR,16)             # round drum
    for i in range(8):a=6.2832*i/8;m.box(6.5+2.12*math.cos(a)-.22,6.5+2.12*math.cos(a)+.22,-.6+2.12*math.sin(a)-.22,-.6+2.12*math.sin(a)+.22,18.6,20.8,WN)
    m.cyl(6.5,-.6,22.1,23.2,1.5,1.0,RF,12);m.ball(6.5,-.6,24.1,1.05,LT);m.rod((6.5,-.6,25.5),(6.5,-.6,28.5),.09,MA)   # lit glass sphere
    m.box(9.6,12.6,-3,3.5,2.9,6.4,CR);m.box(9.3,12.9,-3.3,3.8,6.4,6.8,TR);return m
bldg().put(P(1343,801),math.radians(-9),1.12)
q=M();q.box(-20,17,-5,26,-.4,1.3,ST);q.put(P(1343,803),math.radians(-4))                       # quay
def pontoon(x0,x1,y,n,k,thick,skip=0.,flip=1):
    a,b=P(x0,y),P(x1,y);L=(b-a).length;p=M();p.box(0,L,-.8,.8,.1,.75,WD)
    for i in range(int(L//9)+1):p.cyl(i*9,1.0,0,2.6,.16,.16,WD,6)
    p.put(a)
    for i in range(n):
        if R.random()<skip:continue
        t=(i+.5)/n+R.uniform(-.1,.1)/n;m=(motor(R) if R.random()<.24 else sail(R,thick));side=flip if R.random()<.75 else -flip
        m.put(a.lerp(b,t)+Vector((0,side*6.6*k,0)),math.radians(side*90+R.uniform(-22,22)+(12 if side>0 else -12)),k*R.uniform(.85,1.08))
pontoon(1376,1450,776,8,1.05,3.0,.05)
pontoon(1380,1462,790,7,1.05,2.5,.05)
pontoon(1392,1452,810,4,1.0,2.0,0)
for x,y,r in((1474,783,8),(1468,801,176)):sail(R,2.2).put(P(x,y),math.radians(r),.9)
# ---- Tel Aviv: breakwater, close rows of masts
def rocks(x0,x1,y,h,w):
    a,b=P(x0,y),P(x1,y);n=int((b-a).length/1.7);m=M()
    for i in range(n):
        e=min(1,i/8,(n-i)/8)
        for j in range(3):
            c=a.lerp(b,(i+R.random())/n)-a;s=R.uniform(.9,1.7);z=h*e*(1-j*.33)*R.uniform(.7,1.05);m.box(c.x-s,c.x+s,c.y-j*w-s,c.y-j*w+s,-1,z,RK,s*.35,s*.35)
    m.put(a)
def arm(pts,h):
    m=M();o=P(*pts[0]);W=[P(*p)-o for p in pts]
    for a,b in zip(W,W[1:]):
        n=max(2,int((b-a).length/1.5))
        for i in range(n):
            c=a.lerp(b,(i+R.random())/n);s=R.uniform(1.,1.9);z=h*R.uniform(.55,1.05);m.box(c.x-s,c.x+s,c.y-s,c.y+s,-1,z,RK,s*.35,s*.35)
    m.put(o)
arm([(1824,765.6),(1868,766.6),(1908,766)],1.5);arm([(1955,749.5),(1947,755),(1940,761.5)],1.1)
for x0,x1,y,n,k in((1832,1918,761.5,11,1.3),(1840,1943,757,13,1.45),(1850,1950,753.2,13,1.6)):pontoon(x0,x1,y,n,k,3.4,.12)
m=M();m.cyl(0,0,0,7.5,1.0,.75,WH,10);m.cyl(0,0,7.5,8.2,1.2,1.2,WH,10);m.ball(0,0,9,.8,LT);m.put(P(1825,765.4),0,1.1)       # small light at the entrance
# ---- light
w=D.worlds.new('w');sc.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(1,.66,.46,1);b.inputs[1].default_value=.55
def sun(d,e,c,a):
    l=D.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=a;o=D.objects.new('s',l);v=Vector(d)
    if mir:v.z=-v.z
    o.rotation_euler=v.to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
sun((-.75,-.45,-.32),3.4,(1,.62,.30),.05);sun((.45,.85,-.45),1.1,(1,.74,.58),.6)
c=D.cameras.new('c');co=D.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;co.location=(0,0,CAM);co.rotation_euler=(math.pi/2,0,0)
c.sensor_width=36;c.lens=F/720*36;c.shift_x=(1600-1440)/720;c.shift_y=-(750-HZ)/720;c.clip_end=20000
sc.render.engine='CYCLES';sc.cycles.samples=48;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard'
sc.render.resolution_x=2880;sc.render.resolution_y=880;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=out
bpy.ops.render.render(write_still=True)
