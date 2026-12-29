# Run from project root: blender -b -t 4 -P art/studio.py
import bpy as b, math as m, random as rand, os
from mathutils import Vector
rand.seed(410)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=10
s.cycles.use_denoising=False
s.cycles.max_bounces=3
s.cycles.sample_clamp_indirect=4
s.render.resolution_x=2000
s.render.resolution_y=1000
s.render.resolution_percentage=100
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=94
s.render.filepath=os.path.abspath('public/atelier.jpg')
s.world=b.data.worlds.new('Dusk')
s.world.color=(.038,.055,.09)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def mat(c,metal=.75,rough=.32,power=0,grain=False):
 a=b.data.materials.new('Finish')
 a.use_nodes=True
 t=a.node_tree
 k=t.nodes.get('Principled BSDF')
 k.inputs['Base Color'].default_value=(*c,1)
 k.inputs['Metallic'].default_value=metal
 k.inputs['Roughness'].default_value=rough
 if power:
  k.inputs['Emission Color'].default_value=(*c,1)
  k.inputs['Emission Strength'].default_value=power
 if grain:
  n=t.nodes.new('ShaderNodeTexNoise')
  n.inputs['Scale'].default_value=230
  n.inputs['Detail'].default_value=3
  p=t.nodes.new('ShaderNodeBump')
  p.inputs['Strength'].default_value=.26
  p.inputs['Distance'].default_value=.018
  t.links.new(n.outputs['Fac'],p.inputs['Height'])
  t.links.new(p.outputs['Normal'],k.inputs['Normal'])
 return a
gun=mat((.056,.068,.088),.86,.32,grain=True)
alloy=mat((.24,.27,.34),.9,.24)
dark=mat((.014,.019,.033),.64,.38)
back=mat((.034,.047,.062),.53,.52)
floor=mat((.055,.058,.07),.78,.36,grain=True)
hot=mat((1,.125,.006),.1,.35,5)
amber=mat((1,.062,.002),.2,.38,1.6)
cool=mat((.48,.77,1),.1,.23,6)
def finish(o,a,bev=0):
 o.data.materials.append(a)
 if bev:
  mod=o.modifiers.new('edge','BEVEL');mod.width=bev;mod.segments=2
 return o
def block(p,dim,a,slope=0,angle=0,bev=0):
 b.ops.mesh.primitive_cube_add(size=1,location=p)
 o=b.context.object
 for v in o.data.vertices:
  v.co.x*=dim[0];v.co.y*=dim[1];v.co.z*=dim[2]
 o.rotation_euler=(0,slope,angle)
 return finish(o,a,bev)
def ring(r,w,z,h,a,bev=0,segments=1,gap=0,shift=0):
 points=[];faces=[]
 count=max(4,int(220/segments))
 for i in range(segments):
  k=len(points)
  for j in range(count+1):
   angle=(i+j/count*(1-gap))*m.tau/segments+shift
   for rad,ht in [(r-w,z-h),(r,z-h),(r,z),(r-w,z)]:
    points.append((m.cos(angle)*rad,m.sin(angle)*rad,ht))
   if j:
    ix=k+4*j
    for l in range(4):
     n=(l+1)%4
     faces.append((ix+l-4,ix+n-4,ix+n,ix+l))
   if j==0:faces.append((k,k+1,k+2,k+3))
  e=len(points);faces.append((e-1,e-2,e-3,e-4))
 mesh=b.data.meshes.new('Rim')
 mesh.from_pydata(points,[],faces)
 o=b.data.objects.new('Rim',mesh);s.collection.objects.link(o);finish(o,a,bev)
def bars(r,w,d,z,h,a,n,offset=0):
 for i in range(n):
  u=(i+offset)*m.tau/n
  block((r*m.cos(u),r*m.sin(u),z),(w,d,h),a,0,u)
def light(p,at,pwr,c,size,y=None):
 b.ops.object.light_add(type='AREA',location=p)
 o=b.context.object;o.rotation_euler=(Vector(at)-Vector(p)).to_track_quat('-Z','Y').to_euler()
 o.data.energy=pwr;o.data.color=c;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=y or size
block((0,0,-.76),(70,70,.15),floor)
block((0,14,6),(55,1,17),back)
for i in range(-10,11):
 x=i*1.4
 block((x,12,4),(1.36,1,10),dark,bev=.05)
 block((x,11,3),(.06,.1,7),alloy)
 for j in range(2):
  block((x,11.45,j*3+1.5),(1.12,.25,2.4),back,bev=.025)
  if rand.random()>.6:block((x,11,j*3+.7),(.65,.05,.042),cool)
for i in [-1,1]:
 for j in range(4):
  x=i*(3.6+j*2.6)
  block((x,7,3),(1.3,2,12),dark,i*.32,bev=.08)
  block((x-.5*i,5.9,3),(.14,.14,10),alloy,i*.32)
  block((x-.26*i,5.9,3),(.085,.09,4.3),cool if j%2==0 else amber,i*.32)
 for j in range(15):
  x=rand.uniform(1,11)*i
  block((x,rand.uniform(5,9),.33),(1,1,rand.uniform(.3,2.5)),dark,bev=.065)
  block((x,4.2,rand.uniform(.13,1.18)),(rand.uniform(.04,.66),.03,.02),cool if j%4==0 else amber)
 for j in range(3):
  block((i*(4+1.7*j),4.1,.45),(1.48,.4,.63),gun,bev=.04)
  block((i*(4+1.7*j),3.86,.6),(1.12,.03,.026),amber)
for z in [.15,.34,5.1,5.45]:block((0,9,z),(32,.6,.085),alloy)
for i in range(3):block((0,10,3.7+i*.35),(26,.2,.035),back)
# The turntable
ring(3.58,3.579,-.08,.64,dark,.032)
ring(1.97,1.969,.015,.094,gun,.018)
ring(1.81,.014,.016,.01,alloy)
ring(2.025,.026,.018,.06,amber,.004,4,.05)
ring(2.51,.43,.035,.13,gun,.014,12,.015)
ring(2.47,.018,.039,.01,alloy,.002,12,.02)
ring(2.59,.045,.046,.14,alloy,.008,12,.01)
ring(2.73,.108,.02,.12,dark,.005)
ring(2.695,.054,.027,.025,hot,.004,8,.08,.127)
ring(3.37,.59,.053,.13,gun,.023,16,.024)
ring(3.33,.025,.054,.02,alloy,0,16,.025)
ring(3.45,.042,.043,.13,alloy,.01)
ring(3.59,.1,-.02,.13,dark,.007,32,.035)
ring(3.57,.035,-.16,.05,hot,0,16,.06)
ring(3.67,.12,-.24,.21,gun,.01,16,.01)
ring(3.69,.08,-.32,.024,alloy)
ring(3.72,.08,-.47,.065,amber,.008,8,.19)
ring(3.94,.31,-.58,.13,dark,.02,32,.03)
bars(3.014,.19,.041,.055,.01,dark,160,.5)
bars(3.19,.068,.035,.057,.01,alloy,64,.5)
bars(2.24,.13,.017,.037,.01,alloy,120,.5)
bars(2.29,.22,.045,.04,.008,amber,12,.5)
bars(3.609,.14,.32,-.14,.35,dark,16)
bars(4.55,1.04,.06,-.675,.024,dark,32)
ring(5.55,.021,-.671,.02,amber,0,16,.21)
light((0,4,6),(0,0,0),860,(.61,.78,1),6,1)
light((0,-3,5),(0,1,0),410,(.7,.79,1),8,1)
for sign in [-1,1]:
 light((4.7*sign,2.5,2),(0,0,-.4),415,(.55,.73,1),.42,5)
 light((4.1*sign,-1,.75),(0,0,0),72,(1,.14,.025),.24,2)
 light((2.5*sign,5,5),(0,10,1),480,(.5,.65,1),3)
b.ops.object.camera_add(location=(0,-12,3.92))
cam=b.context.object;s.camera=cam;cam.data.lens=32
cam.rotation_euler=(Vector((0,0,1.91))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.dof.use_dof=True;cam.data.dof.focus_distance=12.3;cam.data.dof.aperture_fstop=.18
s.use_nodes=True
c=s.node_tree;c.nodes.clear()
render=c.nodes.new('CompositorNodeRLayers')
out=c.nodes.new('CompositorNodeComposite')
glow=c.nodes.new('CompositorNodeGlare');glow.glare_type='FOG_GLOW';glow.size=7;glow.quality='HIGH';glow.threshold=.78
c.links.new(render.outputs['Image'],glow.inputs['Image']);c.links.new(glow.outputs[0],out.inputs[0])
b.ops.render.render(write_still=True)
