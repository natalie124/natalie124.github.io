import bpy, os, math, random, numpy as np
from math import sin,cos,pi,atan2,hypot
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
random.seed(21)
def rgb(s):
 return tuple(((int(s[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,)
# Seamless 8 x 24 brick courses
y,x=np.indices((768,768)); row=y//32; xx=(x+48*(row%2))%768
rng=np.random.default_rng(123)
val=rng.uniform(.77,1,(24,8))[row,xx//96]+rng.normal(0,.025,x.shape)
val[(xx%96<3)|(y%32<3)]=.56
img=bpy.data.images.new("Masonry",width=768,height=768)
img.pixels.foreach_set(np.dstack([val,val,val,np.ones_like(val)]).astype('f').ravel())
img.filepath_raw=os.path.abspath('brick.png');img.file_format='PNG';img.save();img.pack()
mats={}
for name,color in dict(Brick='795744',Sand='ebca94',Stone='514e50',Metal='353439',Frame='29292c',Trim='988477',Glass0='344453',Glass1='4c5c69',Glass2='263340',Glass3='65717a',Curtain='aa9f91',Light='ffe1af',Roof='464649',Copper='af7e47',Door='342c29',Rail='403a38',Concrete='b9b3a9',Garden='718457',Grass='879462',Paving='cbc5b7',Wood='956646',Leaves='527348',Leaf='769055').items():
 m=bpy.data.materials.new(name);m.use_nodes=True;mats[name]=m;m.diffuse_color=rgb(color)
 t=m.node_tree;p=t.nodes.get("Principled BSDF");p.inputs['Base Color'].default_value=rgb(color)
 glass=name.startswith('Glass')
 p.inputs['Roughness'].default_value=.15 if glass else .67
 p.inputs['Metallic'].default_value=.37 if glass else .13 if name in ('Frame','Roof','Metal') else 0
 if name=='Light':
  p.inputs['Emission Color'].default_value=rgb(color);p.inputs['Emission Strength'].default_value=2
 if name in ('Brick','Sand'):
  tex=t.nodes.new('ShaderNodeTexImage');tex.image=img
  mix=t.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1;mix.inputs[2].default_value=rgb(color)
  t.links.new(tex.outputs[0],mix.inputs[1]);t.links.new(mix.outputs[0],p.inputs[0])
data={};group='Base';ang=0;off=0
def mesh(m,v,f):
 vs,fs=data.setdefault((group,m),([],[]));q=len(vs);vs.extend(v);fs.extend([tuple(i+q for i in face) for face in f])
faces=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def box(m,x,y,z,w,d,h,a=0):
 u,v=cos(ang),sin(ang);X=x*u-(y-off)*v;Y=x*v+(y-off)*u
 c,s=cos(ang+a),sin(ang+a)
 mesh(m,[(X+i*w*c-j*d*s,Y+i*w*s+j*d*c,z+k*h) for k in (0,1) for i,j in ((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5))],faces)
def edge(m,x,y,X,Y,z,d,h):
 box(m,(x+X)/2,(y+Y)/2,z,hypot(X-x,Y-y),d,h,atan2(Y-y,X-x))
def rail(x,y,X,Y,z,h=1.02,step=.15):
 n=max(1,round(hypot(X-x,Y-y)/step))
 for dh in (.09,h):edge('Rail',x,y,X,Y,z+dh,.043,.04)
 for i in range(n+1):
  w=.044 if i%6==0 or i==n else .021
  box('Rail',x+(X-x)*i/n,y+(Y-y)*i/n,z,w,w,h)
def pane(x,y,X,Y,z,h,n=2):
 g='Glass'+str(random.choice([0,1,2,1,0,3]))
 edge(g,x,y,X,Y,z,.07,h)
 for dz in (0,h-.069):edge('Frame',x,y,X,Y,z+dz,.115,.069)
 for i in range(n+1):
  a=i/n;box('Frame',x+(X-x)*a,y+(Y-y)*a,z,.074,.12,h)
 if random.random()<.38:
  edge('Curtain',x,y-.04,X,Y-.04,z+h-.29,.02,.23)
def window(x,z,w,h,door=False):
 b=z+(.09 if door else .78)
 box('Sand',x,-.033,b-.095,w+.36,.125,h+.28)
 box('Sand',x,-.075,b+h+.18,w+.44,.17,.086)
 box('Stone',x,-.105,b-.04,w+.1,.09,h+.09)
 pane(x-w/2,-.156,x+w/2,-.156,b,h,2 if w>1.55 else 1)
 box('Metal',x,-.14,b-.07,w+.22,.21,.065)
 if door:box('Trim',x+.065,-.226,b+.89,.024,.045,.22)
def bay(a,b,z,left,right):
 l=a+left;r=b-right
 for x,y,X,Y in [(a,0,l,-.92),(l,-.92,r,-.92),(r,-.92,b,0)]:
  if X==x and Y==y:continue
  edge('Brick',x,y,X,Y,z,.19,3.12)
  edge('Metal',x,y-.045,X,Y-.045,z+.035,.2,.07)
  pane(x,y-.13,X,Y-.13,z+.73,2.08,max(1,round((X-x)/.86)))
  edge('Metal',x,y-.13,X,Y-.13,z+.66,.18,.075)
  edge('Frame',x,y-.13,X,Y-.13,z+2.81,.16,.10)
 box('Brick',(l+r)/2,-.35,z,r-l,.67,3.12)
def balcony(a,b,z,split=False,door_x=None):
 w=b-a;x=(a+b)/2
 box('Metal',x,-.49,z-.11,w,1.08,.18)
 box('Trim',x,-.49,z+.055,w,1.08,.03)
 rail(a+.04,-.975,b-.04,-.975,z+.08)
 for xx in [a+.04,b-.04]+([x] if split else []):rail(xx,-.98,xx,-.03,z+.08)
 if split:
  box('Rail',x,-.52,z+.08,.042,.96,.08)
  for k in [-1,1]:window(x+k*w/4,z,1.67,2.23,True)
 else:window(door_x if door_x is not None else x+(.62*(1 if x>0 else -1) if w>4 else 0),z,1.68,2.23,True)
# Plan calibration, about 41.4 pixels per metre
W=50.4;D=15.5;H=3.12;Z=1.08;T=Z+4*H
box('Stone',0,0,0,W+.05,D+.05,Z)
for k in range(4):
 ang=0;off=0;group='Level'+str(k+1);z=Z+k*H
 box('Brick',0,0,z,W,D,H)
 for side in range(4):
  ang=side*pi/2;off=D/2 if side%2==0 else W/2
  if side%2:
   box('Sand',0,-.024,z+.06,D,.06,.085)
   window((1 if side==1 else -1)*1.32,z,1.44,1.68)
   continue
  for sign in [-1,1]:
   def interval(a,b):return sorted([sign*a,sign*b])
   def pier(x,w):
    box('Sand',sign*x,-.081,z,w,.22,H)
    for i in range(5):box('Brick',sign*x,-.2,z+.16+i*.61,w+.02,.026,.061)
   pier(24.97,.46)
   for i in range(2):box('Sand',sign*14.96,-.022,z+.05+i*.16,2.81,.065,.064) if side==0 else None
   if side==0:
    balcony(*interval(19.27,24.77),z,True)
    balcony(*interval(2.02,7.94),z,door_x=sign*3.93)
    window(sign*6.43,z,1.31,1.55)
    balcony(*interval(8.1,10.63),z)
    for a,b,l,r in [(0,2.48,0,.88),(10.63,13.38,.88,0),(16.54,19.27,0,.88)]:
     bay(*interval(a,b),z,*((l,r) if sign>0 else (r,l)))
    pier(13.46,.38);pier(16.46,.38)
    if k:window(sign*14.96,z,1.51,1.38)
    for x in [8.04,24.61]:
     box('Metal',sign*x,-.24,z,.093,.11,H)
   else:
    for a,b in [(5.33,10.24),(16.39,21.59)]:
     bay(*interval(a,b),z,.91,.91)
     pier((a+b)/2,.32)
     box('Sand',sign*(a+b)/2,-1.08,z,.31,.22,H)
    balcony(*interval(21.59,24.77),z,door_x=sign*23.27)
    balcony(*interval(10.24,16.39),z,True)
    balcony(*interval(.08,5.33),z)
    window(sign*1.18,z,1.31,1.55)
    box('Metal',sign*13.32,-1.06,z,.095,.09,H)
  if side==0:box('Sand',0,-1.09,z,.34,.21,H)
ang=0;off=0

group='Entry';off=D/2
for sign in [-1,1]:
 x=sign*14.96
 box('Stone',x,-.37,0,3.18,.78,Z)
 box('Door',x,-.13,Z,2.29,.3,2.51)
 pane(x-.98,-.31,x+.98,-.31,Z+.1,2.23)
 for j in [-1,1]:
  box('Copper',x+j*.113,-.4,Z+.64,.035,.065,.8)
  box('Metal',x+j*1.44,-2.36,Z,.105,.105,2.64)
  box('Light',x+j*1.27,-.28,Z+1.45,.1,.09,.48)
 box('Metal',x,-1.45,Z+2.58,4.44,3.02,.33)
 box('Wood',x,-1.47,Z+2.55,4.28,2.9,.046)
 box('Light',x,-2.76,Z+2.54,3.8,.06,.022)
 box('Stone',x,-1.42,0,3.66,2.84,Z)
 for i in range(7):
  box('Concrete',x,-2.98-.32*i,0,3.54,.322,Z*(7-i)/7)
 for j in [-1,1]:
  rail(x+j*1.69,-.38,x+j*1.69,-2.86,Z,.93,.7)
  for i in range(7):box('Rail',x+j*1.69,-2.97-.32*i,Z*(7-i)/7,.045,.045,.96)
  for i in range(6):
   a=Vector((x+j*1.69,-2.97-.32*i,Z*(7-i)/7+.95));b=a+Vector((0,-.32,-Z/7))
   u=Vector((.025,0,0));v=Vector((0,.01,-.022))
   mesh('Rail',[p+u*s+v*t for p in (a,b) for s,t in [(-1,-1),(1,-1),(1,1),(-1,1)]],faces)
ang=0;off=0;group='Crown'
box('Frame',0,0,T-.08,51.34,18.28,.26)
box('Metal',0,0,T+.18,51.45,18.33,.09)
def hip(z,h,w,d):
 v=[(-w,-d,z),(w,-d,z),(w,d,z),(-w,d,z),(-w+d,0,z+h),(w-d,0,z+h)]
 mesh('Roof',v,[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(3,2,1,0)])
hip(T+.25,1.82,25.71,9.15)
for s in [-1,1]:
 rail(-24.9,s*8.36,24.9,s*8.36,T+.38,.59,1.65)
 rail(24.9*s,-8.36,24.9*s,8.36,T+.38,.59,1.65)
 for x in [-20.4,-9.4,9.4,20.4]:
  box('Brick',x,s*4.33,T,.92,.71,2.08)
  box('Metal',x,s*4.33,T+2.05,1.08,.85,.115)
  for j in [-.22,.22]:
   box('Trim',x+j,s*4.33,T+2.16,.183,.18,.34)
   box('Frame',x+j,s*4.33,T+2.5,.23,.23,.06)
for x in [-14.96,14.96]:
 mesh('Frame',[(x-1.24,-8.65,T+.2),(x+1.24,-8.65,T+.2),(x,-8.65,T+1.55),(x,-2,T+1.55)],[(0,1,2),(2,1,3),(0,2,3)])
 for i in range(5):box('Trim',x,-8.67,T+.4+i*.13,1.23-.2*i,.05,.033)
group='Court'
box('Garden',0,0,-.49,65,34,.44)
box('Paving',0,0,-.09,55,21,.09)
box('Paving',0,-14.5,-.075,65,2.64,.08)
for s in [-1,1]:
 box('Paving',s*14.96,-11.93,-.03,4.06,3.61,.045)
 for x in [7,22]:
  x*=s
  for i in [-1,1]:box('Metal',x+i*.88,-12.8,0,.095,.56,.46)
  for i in range(4):box('Wood',x,-12.54-i*.143,.46,2.22,.13,.055)
  for i in range(3):box('Wood',x,-12.53,.6+i*.14,2.22,.065,.123)
  for i in [-1,1]:box('Metal',x+i*.88,-12.47,.46,.077,.064,.53)
 for x in [10.8,19.1,28]:
  box('Metal',x*s,-12.51,0,.102,.102,3.63)
  box('Metal',x*s,-12.85,3.61,.15,.86,.106)
  box('Light',x*s,-13,3.59,.147,.55,.04)
# Shaped planting beds
def shrub(x,y,z,r,m):
 v=[];f=[];n=9
 for i in range(5):
  t=i*pi/4
  for j in range(n):
   a=(j+i*.5)*2*pi/n;R=r*random.uniform(.93,1.07)
   v.append((x+R*sin(t)*cos(a),y+R*sin(t)*sin(a),z-R*cos(t)*.83))
   if i:
    k=(i-1)*n+j;l=(i-1)*n+(j+1)%n
    f.extend([(k,l,k+n),(l,l+n,k+n)])
 mesh(m,v,f)
for y in (-11.32,11.42):
 for a,b in [(-25,-17.6),(-12.4,12.4),(17.6,25)]:
  box('Stone',(a+b)/2,y,-.08,b-a,1.33,.26);box('Grass',(a+b)/2,y,.18,b-a-.16,1.18,.025)
  for i in range(round(b-a)):
   shrub(a+.52+i,y,.42,random.uniform(.4,.7),random.choice(['Leaves','Leaf']))
# Assemble by storey and finish
for (g,m),(v,f) in data.items():
 col=bpy.data.collections.get(g)
 if not col:col=bpy.data.collections.new(g);sc.collection.children.link(col)
 me=bpy.data.meshes.new(g+'_'+m);me.from_pydata(v,[],f);me.update()
 ob=bpy.data.objects.new(me.name,me);col.objects.link(ob);me.materials.append(mats[m])
 if m in ('Brick','Sand'):
  uv=me.uv_layers.new()
  for poly in me.polygons:
   n=poly.normal;u=Vector((-n.y,n.x,0)).normalized()
   if u.length<.1:u=Vector((1,0,0))
   for i in poly.loop_indices:
    pt=me.vertices[me.loops[i].vertex_index].co
    uv.data[i].uv=(pt.dot(u)/2.08,(pt.z if abs(n.z)<.9 else pt.y)/2.08)
def path(s):return os.path.abspath(s)
bpy.ops.export_scene.gltf(filepath=path('House.glb'),export_format='GLB',export_cameras=False,export_lights=False,export_yup=True)
import base64
open('house-data.js','w').write('const houseData="'+base64.b64encode(open('House.glb','rb').read()).decode()+'";')
world=bpy.data.worlds.new('Sky');sc.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs[0].default_value=(.63,.76,.97,1)
world.node_tree.nodes['Background'].inputs[1].default_value=.62
bpy.ops.object.light_add(type='SUN',location=(28,-42,49));sun=bpy.context.object
sun.rotation_euler=(-sun.location).to_track_quat('-Z','Y').to_euler();sun.data.energy=3.6;sun.data.angle=.12;sun.data.color=(1,.87,.72)
bpy.ops.object.camera_add(location=(43,-82,22));cam=bpy.context.object
cam.rotation_euler=(Vector((1,0,6.3))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=50;sc.camera=cam
sc.render.engine='CYCLES';sc.cycles.samples=10;sc.cycles.max_bounces=3;sc.cycles.use_denoising=True
sc.render.resolution_x=1280;sc.render.resolution_y=720;sc.render.resolution_percentage=100
sc.render.filepath='//preview.png'
for a in bpy.context.screen.areas:
 if a.type=='VIEW_3D':
  r=a.spaces.active;r.region_3d.view_distance=68;r.region_3d.view_location=(0,0,6);r.region_3d.view_rotation=cam.rotation_euler.to_quaternion();r.clip_end=2000;r.shading.color_type='MATERIAL'
bpy.ops.wm.save_as_mainfile(filepath=path('House.blend'),compress=True)
bpy.ops.render.render(write_still=True)

