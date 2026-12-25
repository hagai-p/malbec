import bpy, math, sys, numpy as np
from mathutils import Vector
opt=dict(a.split('=') for a in sys.argv[1:]); W=int(opt.get('w',960)); SPP=int(opt.get('spp',24)); OUT=opt['out']
rng=np.random.default_rng(5)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; D=bpy.data
K=.35; HAZE=(.95,.50,.27)
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
class N:
    def __init__(s,name): s.m=D.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.t.nodes.clear(); s.out=s('ShaderNodeOutputMaterial')
    def __call__(s,typ,inp={},**p):
        n=s.t.nodes.new(typ)
        for k,v in p.items(): setattr(n,k,v)
        for k,v in inp.items():
            i=n.inputs[k]
            if hasattr(v,'is_linked'): s.t.links.new(v,i)
            else: i.default_value=v
        return n
    def math(s,op,a,b=0.):
        n=s('ShaderNodeMath',operation=op)
        for i,v in zip(n.inputs,(a,b)):
            if hasattr(v,'is_linked'): s.t.links.new(v,i)
            else: i.default_value=v
        return n.outputs[0]
    def ramp(s,f,st):
        n=s('ShaderNodeValToRGB',{'Fac':f}); e=n.color_ramp.elements
        while len(e)<len(st): e.new(.5)
        for el,(p,c) in zip(e,st): el.position=p; el.color=(*c,1)
        return n.outputs[0]
    def done(s,sh,haze=1000.):   # air between us and the far rows
        d=s('ShaderNodeCameraData').outputs['View Distance']; f=s.math('SUBTRACT',1.,s.math('EXPONENT',s.math('DIVIDE',d,-haze)))
        f=s.math('MULTIPLY',f,s('ShaderNodeLightPath').outputs['Is Camera Ray'])
        e=s('ShaderNodeEmission',{'Color':(*HAZE,1),'Strength':.75}).outputs[0]
        s.t.links.new(s('ShaderNodeMixShader',{0:f,1:sh,2:e}).outputs[0],s.out.inputs[0]); return s.m
def leafmat(name,a,b,rough,back):
    n=N(name); r=n('ShaderNodeAttribute',attribute_name='tone').outputs['Fac']; v=n('ShaderNodeAttribute',attribute_name='vein').outputs['Fac']
    c=n.ramp(r,[(0,a),(.62,b),(.88,tuple(min(1,x*1.5) for x in b)),(1,lin('#a9a02e'))]); mx=n('ShaderNodeMix',data_type='RGBA'); s=[i for i in mx.inputs if i.enabled]
    n.t.links.new(n.math('MULTIPLY',v,.5),s[0]); n.t.links.new(c,s[1]); s[2].default_value=(*[min(1,x*2+.05) for x in b],1); c=[o for o in mx.outputs if o.enabled][0]
    co=n('ShaderNodeTexCoord').outputs['Object']; nz=n('ShaderNodeTexNoise',{'Vector':co,'Scale':26.,'Detail':6.,'Roughness':.65}).outputs['Fac']; hs=n('ShaderNodeHueSaturation',{'Color':c,'Hue':.5}); n.t.links.new(n('ShaderNodeMapRange',{'Value':nz,'From Min':.3,'From Max':.7,'To Min':.62,'To Max':1.38}).outputs[0],hs.inputs['Value']); c=hs.outputs[0]
    bp=n('ShaderNodeBump',{'Height':n.math('ADD',n.math('MULTIPLY',v,.6),n.math('MULTIPLY',nz,.8)),'Strength':.5,'Distance':.006}).outputs[0]
    p=n('ShaderNodeBsdfPrincipled',{'Base Color':c,'Roughness':rough,'Normal':bp}).outputs[0]
    t=n('ShaderNodeBsdfTranslucent',{'Color':(*back,1)}).outputs[0]
    return n.done(n('ShaderNodeMixShader',{0:.50,1:p,2:t}).outputs[0])
VINE=leafmat('vine',lin('#24420f'),lin('#5d8a22'),.5,(.42,.55,.05)); CIT=leafmat('cit',lin('#1b3a0c'),lin('#547d1a'),.40,(.68,.66,.05))
n=N('grape'); r=n('ShaderNodeAttribute',attribute_name='tone').outputs['Fac']; co=n('ShaderNodeTexCoord').outputs['Object']
nz=n('ShaderNodeTexNoise',{'Vector':co,'Scale':34.,'Detail':5.}).outputs['Fac']
mx=n('ShaderNodeMix',data_type='RGBA'); s=[i for i in mx.inputs if i.enabled]; n.t.links.new(n('ShaderNodeMapRange',{'Value':nz,'From Min':.35,'From Max':.65,'To Max':.6}).outputs[0],s[0]); n.t.links.new(n.ramp(r,[(0,lin('#1c0b2c')),(.7,lin('#3a1240')),(1,lin('#64163f'))]),s[1]); s[2].default_value=(*lin('#6a69a0'),1)
GR=n.done(n('ShaderNodeBsdfPrincipled',{'Base Color':[o for o in mx.outputs if o.enabled][0],'Roughness':.33,'Subsurface Weight':.25,'Subsurface Radius':(.02,.004,.01),'Subsurface Scale':.5}).outputs[0])
n=N('orange'); co=n('ShaderNodeTexCoord').outputs['Object']; r=n('ShaderNodeAttribute',attribute_name='tone').outputs['Fac']
b=n('ShaderNodeBump',{'Height':n('ShaderNodeTexNoise',{'Vector':co,'Scale':210.,'Detail':3.}).outputs['Fac'],'Strength':.75,'Distance':.004,'Normal':n('ShaderNodeBump',{'Height':n('ShaderNodeTexNoise',{'Vector':co,'Scale':22.}).outputs['Fac'],'Strength':.35,'Distance':.012}).outputs[0]}).outputs[0]
OR=n.done(n('ShaderNodeBsdfPrincipled',{'Base Color':n.ramp(r,[(0,lin('#ee7600')),(1,lin('#ffa81f'))]),'Roughness':.46,'Normal':b,'Subsurface Weight':.25,'Subsurface Radius':(.03,.012,.003),'Subsurface Scale':.5}).outputs[0])
def plain(name,c,ro=.85): n=N(name); return n.done(n('ShaderNodeBsdfPrincipled',{'Base Color':(*c,1),'Roughness':ro}).outputs[0])
BARK=plain('bark',lin('#33190f')); DARK=plain('dark',lin('#1a3310'))
# ── mesh builders (numpy, joined)
class M:
    def __init__(s): s.v=[];s.f=[];s.mi=[];s.t=[];s.ve=[];s.n=0
    def add(s,v,f,mi,tone,vein=None):
        s.v.append(v); s.f+= (np.asarray(f)+s.n).tolist() if not isinstance(f,list) else [[i+s.n for i in q] for q in f]
        s.mi+=[mi]*len(f); s.t.append(np.full(len(v),tone)); s.ve.append(np.zeros(len(v)) if vein is None else vein); s.n+=len(v)
    def make(s,name,mats):
        m=D.meshes.new(name); m.from_pydata(np.concatenate(s.v).tolist(),[],s.f); m.polygons.foreach_set('use_smooth',[True]*len(m.polygons)); m.polygons.foreach_set('material_index',s.mi)
        for x in mats: m.materials.append(x)
        for nm,d in (('tone',s.t),('vein',s.ve)): m.attributes.new(nm,'FLOAT','POINT').data.foreach_set('value',np.concatenate(d).astype('f'))
        m.update(); return m
def vleaf(nr=5,na=54):
    L=[(90,1.,30),(38,.88,27),(142,.88,27),(-14,.68,27),(194,.68,27)]; v=[(0,0,0)];ve=[1.];f=[]
    for i in range(1,nr+1):
        for j in range(na):
            d=360*j/na; r=.40
            for c,l,w in L:
                k=abs((d-c+180)%360-180)
                if k<w: r=max(r,.40+(l-.40)*(1-k/w)**.65)
            k=abs((d-270+180)%360-180); r*=1-.75*math.exp(-(k/16)**2); r*=1+.07*(1 if j%2 else -1)*(i==nr); q=i/nr; a=math.radians(d); x,y=r*q*math.cos(a),r*q*math.sin(a)
            vv=max((max(0,1-abs(-x*math.sin(math.radians(c))+y*math.cos(math.radians(c)))/.05) if x*math.cos(math.radians(c))+y*math.sin(math.radians(c))>0 else 0) for c,l,w in L)
            v.append((x,y,.08*math.sin(5*x+1)*q-.22*(r*q)**2)); ve.append(vv)
    f+=[[0,1+j,1+(j+1)%na] for j in range(na)]
    for i in range(nr-1): f+=[[1+i*na+j,1+(i+1)*na+j,1+(i+1)*na+(j+1)%na,1+i*na+(j+1)%na] for j in range(na)]
    return np.array(v),f,np.array(ve)
def cleaf():
    v=[];ve=[];f=[];nu,nv=8,4
    for i in range(nu+1):
        t=i/nu; w=.23*math.sin(math.pi*min(1,t**.85))**.8+.004
        for j in range(nv+1): s=2*j/nv-1; v.append((t-.5,w*s,.12*abs(s)*w*4-.22*t*t+.1*t)); ve.append(1. if j==nv//2 else 0)
    for i in range(nu): f+=[[i*(nv+1)+j,(i+1)*(nv+1)+j,(i+1)*(nv+1)+j+1,i*(nv+1)+j+1] for j in range(nv)]
    return np.array(v),f,np.array(ve)
def sph(nu=20,nv=12):
    v=[(math.sin(math.pi*j/nv)*math.cos(2*math.pi*i/nu),math.sin(math.pi*j/nv)*math.sin(2*math.pi*i/nu),math.cos(math.pi*j/nv)) for j in range(nv+1) for i in range(nu)]
    return np.array(v),[[j*nu+i,(j+1)*nu+i,(j+1)*nu+(i+1)%nu,j*nu+(i+1)%nu] for j in range(nv) for i in range(nu)]
def frame(nrm,up):   # leaf lies across nrm, tip along up
    nrm=nrm/np.linalg.norm(nrm); x=np.cross(up,nrm); x/=np.linalg.norm(x)+1e-9; return np.stack([x,np.cross(nrm,x),nrm],1)
VL,CL,SP=vleaf(),cleaf(),sph()
def cluster(m,p,s):
    nb=62; t=rng.random(nb)**.8; R=.062*np.sin(np.pi*np.clip(t*.75+.22,0,1))**.8+.008; a=rng.random(nb)*6.28; pos=np.stack([R*np.cos(a),R*np.sin(a),-.21*t],1); r=.0145
    for _ in range(120):
        d=pos[:,None]-pos[None]; di=np.linalg.norm(d,axis=2)+1e-9; ov=np.clip(2*r*.95-di,0,None); np.fill_diagonal(ov,0); pos+=.4*(d/di[...,None]*ov[...,None]).sum(1); pos[:,:2]*=.992
    for q in pos: m.add(SP[0]*r*s*rng.uniform(.9,1.12)+p+q*s,SP[1],1,rng.random())
def tube(m,pts,r,mi):
    k=8; v=[]
    for (p,rr) in zip(pts,r): v+=[(p[0]+rr*math.cos(6.283*i/k),p[1]+rr*math.sin(6.283*i/k),p[2]) for i in range(k)]
    m.add(np.array(v),[[j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i] for j in range(len(pts)-1) for i in range(k)],mi,.5)
def vine(near):          # 1.5 m of row along y
    m=M()
    for i in range(660):
        y=rng.uniform(-.85,.85); z=1.0+.95*rng.random()**.7+.10*math.sin(y*5); sd=rng.choice((-1,1)); x=sd*(.10+.24*rng.random())*(1-.25*(z-.95))
        nrm=np.array([sd*1.,rng.normal(0,.5),rng.normal(.45,.45)]); up=np.array([rng.normal(0,.4),rng.normal(0,.5),-1.]); s=rng.uniform(.075,.125)
        m.add(VL[0]@frame(nrm,up).T*s+(x,y,z),VL[1],0,rng.random(),VL[2])
    for i in range(5): sd=1 if i<4 else -1; cluster(m,np.array([sd*rng.uniform(.33,.39),-.55+.37*(i%4)+rng.normal(0,.07),rng.uniform(1.08,1.52)]),rng.uniform(1.2,1.75))
    tube(m,[(0,0,0),(.03,.02,.5),(-.01,0,1.05)],[.045,.035,.03],2); return m.make('vine',[VINE,GR,BARK])
def tree(fruit=130,leaves=6500,fr0=.060):
    m=M(); c=np.array([0,0,1.40]); R=np.array([.98,.98,.86]); m.add(SP[0]*R*.74+c,SP[1],3,.5); ph=rng.uniform(0,6.28,4)
    lump=lambda d:1+.10*math.sin(d[0]*6+ph[0])*math.sin(d[1]*6+ph[1])+.09*math.sin(d[2]*8+ph[2]+d[0]*3)
    for i in range(leaves):
        d=rng.normal(size=3); d/=np.linalg.norm(d); d[2]=max(d[2],-.80); p=c+d*R*lump(d)*rng.uniform(.78,1.05)
        m.add(CL[0]@frame(d+rng.normal(0,.45,3),np.array([rng.normal(0,.6),rng.normal(0,.6),-.7])).T[[1,0,2]]*rng.uniform(.075,.118)+p,CL[1],0,rng.random(),CL[2])
    k=0
    while k<fruit:                                   # fruit hangs in twos and threes, more on the lower half
        d=rng.normal(size=3); d/=np.linalg.norm(d); d[2]-=.15
        for q in range(rng.choice((1,1,2,3))):
            e=d+rng.normal(0,.06,3); e/=np.linalg.norm(e); fr=fr0*rng.uniform(.88,1.12); p=c+e*R*lump(e)*rng.uniform(.95,1.02); p[2]-=.03
            m.add(SP[0]*np.array([1,1,.94])*fr+p,SP[1],1,rng.random()); cx=np.array([rng.normal(0,.35),rng.normal(0,.35),1.]); cx/=np.linalg.norm(cx); m.add(SP[0]*np.array([.13,.13,.06])*fr+p+cx*fr*.93,SP[1],2,.5); k+=1
    tube(m,[(0,0,-.08),(.02,.01,.35),(-.02,0,.9)],[.085,.065,.06],2); tube(m,[(0,0,.45),(.3,.1,.95)],[.045,.03],2); tube(m,[(0,0,.5),(-.28,-.12,.98)],[.045,.03],2); return m.make('tree',[CIT,OR,BARK,DARK])
def put(me,x,y,z,rz,s=1.): o=D.objects.new('i',me); o.location=(x,y,z); o.rotation_euler=(0,0,rz); o.scale=(s,s,s*rng.uniform(.95,1.05)); sc.collection.objects.link(o)

F=1045.; HV=492.; CH=1.75
def hill(y): t=np.clip((y-20)/76.,0,1); return 8.7*t*t*(3-2*t)*.5+8.7*.5*t+.95*t*t
near=[tree(185,11500) for _ in range(4)]; mid=[tree(115,5200,.064) for _ in range(3)]; tr=[tree(58,2600,.085) for _ in range(3)]
def shr(y): t=np.clip((y-14)/34.,0,1); return 1-.46*t*t*(3-2*t)       # the hill is seen from afar: rows close up as the vineyard's do
X0,DX=2.42,3.55
for r in range(40):
    y=3.35+1.05*(r%2)
    while y<97:
        k=float(shr(y)); X=(X0+DX*r)*k
        if X/y<.92 and (r==0 or y>4.6):
            me=(near if y<12 else mid if y<30 else tr)[rng.integers(3)]; put(me,X+rng.normal(0,.07)*k,y,float(hill(y)),rng.random()*6.28,k*rng.uniform(.80,.90))
        y+=(2.12+rng.normal(0,.10))*k
# tilled soil between the rows, dissolving into the photographed path
gx=np.concatenate([np.linspace(.4,6,60),np.linspace(6.3,95,60)]); gy=np.concatenate([np.linspace(1.5,20,90),np.linspace(20.5,99,120)])
gv=[(x*float(shr(y)),y,float(hill(y))+.035*math.sin(x*9)*math.exp(-y/30)) for y in gy for x in gx]; nx=len(gx); gm=D.meshes.new('soil'); gm.from_pydata(gv,[],[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(len(gy)-1) for i in range(nx-1)])
gm.polygons.foreach_set('use_smooth',[True]*len(gm.polygons)); at=gm.attributes.new('row','FLOAT','POINT'); at.data.foreach_set('value',np.array([x-np.interp(y,[10,18,28,36,45,70],[1.4,1.35,1.1,.6,.4,.3]) for y in gy for x in gx],'f'))
n=N('soil'); co=n('ShaderNodeTexCoord').outputs['Object']; st=n('ShaderNodeMapping',{'Vector':co,'Scale':(1.,.35,1.)}).outputs[0]
f1=n('ShaderNodeTexNoise',{'Vector':st,'Scale':7.,'Detail':9.,'Roughness':.72}).outputs['Fac']; f2=n('ShaderNodeTexNoise',{'Vector':co,'Scale':38.,'Detail':6.,'Roughness':.7}).outputs['Fac']
col=n.ramp(n.math('ADD',n.math('MULTIPLY',f1,.6),n.math('MULTIPLY',f2,.4)),[(.36,lin('#190a09')),(.50,lin('#40190f')),(.58,lin('#6e2f1c')),(.68,lin('#a8542a'))])
bp=n('ShaderNodeBump',{'Height':f2,'Strength':.9,'Distance':.05,'Normal':n('ShaderNodeBump',{'Height':f1,'Strength':.6,'Distance':.12}).outputs[0]}).outputs[0]
p=n('ShaderNodeBsdfPrincipled',{'Base Color':col,'Roughness':.95,'Normal':bp}).outputs[0]
rw=n('ShaderNodeAttribute',attribute_name='row').outputs['Fac']; al=n('ShaderNodeMapRange',{'Value':n.math('ADD',rw,n.math('MULTIPLY',n.math('SUBTRACT',f1,.5),.7)),'From Min':0.,'From Max':.3}).outputs[0]
SOIL=n.done(n('ShaderNodeMixShader',{0:al,1:n('ShaderNodeBsdfTransparent').outputs[0],2:p}).outputs[0]); gm.materials.append(SOIL); go=D.objects.new('soil',gm); sc.collection.objects.link(go)
wood=[tree(0,2600) for _ in range(3)]
for px,py,h in ((558,371,10),(569,374,13),(579,375,11)):
    d=70.; put(wood[rng.integers(3)],(px-672)/F*d,d+rng.normal(0,1),CH+(HV-py)/F*d,rng.random()*6.28,h/F*d/2.35)
# ── evening light: sun low over the water, warm glow around it, soft violet sky behind us
l=D.lights.new('sun','SUN'); l.energy=float(opt.get('sun',6.0)); l.angle=math.radians(2.5); l.color=(1,.66,.30); s=D.objects.new('sun',l); s.rotation_euler=Vector((.42,-.80,-.36)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(s)
l=D.lights.new('fill','SUN'); l.energy=2.35; l.angle=math.radians(10); l.color=(1,.74,.40); s=D.objects.new('fill',l); s.rotation_euler=Vector((.80,.62,-.55)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(s)
wd=D.worlds.new('w'); sc.world=wd; wd.use_nodes=True; t=wd.node_tree; bg=next(x for x in t.nodes if x.type=='BACKGROUND') if any(x.type=='BACKGROUND' for x in t.nodes) else None
if not bg: bg=t.nodes.new('ShaderNodeBackground'); ot=t.nodes.new('ShaderNodeOutputWorld'); t.links.new(bg.outputs[0],ot.inputs[0])
tc=t.nodes.new('ShaderNodeTexCoord'); dt=t.nodes.new('ShaderNodeVectorMath'); dt.operation='DOT_PRODUCT'; dt.inputs[1].default_value=Vector((0,1,.05)).normalized(); t.links.new(tc.outputs['Generated'],dt.inputs[0])
rp=t.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements; 
while len(e)<5: e.new(.5)
for el,(p,c) in zip(e,((0,(.30,.24,.38)),(.55,(.42,.28,.38)),(.82,(.80,.36,.26)),(.96,(1.,.60,.26)),(1,(1.,.90,.58)))): el.position=p; el.color=(*c,1)
t.links.new(dt.outputs['Value'],rp.inputs[0]); t.links.new(rp.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.45
cam=D.cameras.new('c'); cam.lens=28; cam.clip_end=30000; c=D.objects.new('c',cam); c.location=(0,0,CH); c.rotation_euler=(math.pi/2,0,0); cam.shift_y=(HV-6-378)/1344; sc.collection.objects.link(c); sc.camera=c
r=sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=round(W*9/16); r.film_transparent=True; cy=sc.cycles; cy.samples=SPP; cy.use_denoising=True; cy.max_bounces=7; cy.sample_clamp_indirect=4; cy.adaptive_threshold=.03; cy.caustics_reflective=False; cy.caustics_refractive=False

if opt.get('strip'): r.use_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=0,1,.44,.60
if opt.get('mask'):
    for x in D.materials:
        t=x.node_tree; e=t.nodes.new('ShaderNodeEmission'); v=1. if x.name=='soil' else 0.; e.inputs[0].default_value=(v,v,v,1); o=next(q for q in t.nodes if q.type=='OUTPUT_MATERIAL'); t.links.new(e.outputs[0],o.inputs[0])
    cy.max_bounces=0
sc.view_settings.view_transform='Standard'; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; r.image_settings.color_depth='16'; r.filepath=OUT; bpy.ops.render.render(write_still=True); print('done')
