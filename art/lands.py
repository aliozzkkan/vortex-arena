# Atmospheric landscape thumbnails. Run with blender -b -P art/lands.py.
import bpy as b, math as m, random as r, os
from mathutils import Vector,noise
def build(k):
 b.ops.wm.read_factory_settings(use_empty=True)
 r.seed(k*19)
 s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=14;s.cycles.use_denoising=False;s.cycles.max_bounces=3
 s.render.resolution_x=600;s.render.resolution_y=236;s.render.resolution_percentage=100
 s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=91
 s.render.filepath=os.path.abspath('public/land%d.jpg'%k)
 s.view_settings.look='AgX - High Contrast'
 sky=[(.94,.29,.095),(.056,.31,.34),(.14,.49,1)][k]
 sun=[(1,.62,.29),(.74,1,.94),(.69,.95,1)][k]
 ground=[(.36,.131,.05),(.056,.28,.31),(.32,.6,.92)][k]
 s.world=b.data.worlds.new('Horizon');s.world.color=sky
 def mat(c,h,ref,detail=False):
  a=b.data.materials.new('Stone')
  a.use_nodes=True;t=a.node_tree
  p=t.nodes.get('Principled BSDF')
  p.inputs['Base Color'].default_value=(*c,1)
  p.inputs['Metallic'].default_value=ref
  p.inputs['Roughness'].default_value=h
  if detail:
   n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=53;n.inputs['Detail'].default_value=6
   q=t.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=.64 if k==0 else .14;q.inputs['Distance'].default_value=.05
   t.links.new(n.outputs['Fac'],q.inputs['Height']);t.links.new(q.outputs[0],p.inputs['Normal'])
  return a
 rock=mat(ground,[.89,.12,.24][k],[.12,.83,.53][k],k!=1)
 flat=mat(tuple(x*.43 for x in ground),[.62,.06,.21][k],.62,True)
 pale=mat(sun,.29,.51)
 b.ops.mesh.primitive_plane_add(size=130,location=(0,0,0))
 b.context.object.data.materials.append(flat)
 def hills(x,y,z,sc,amt,mount):
  b.ops.mesh.primitive_ico_sphere_add(subdivisions=amt,radius=1,location=(x,y,z))
  o=b.context.object
  for v in o.data.vertices:
   co=v.co;v.co*=1+(.76 if mount else .35)*noise.fractal(co*1.6+Vector((x,y,0)),.85,2.3,5)
  o.scale=sc
  o.rotation_euler.z=r.random()*6.28
  o.data.materials.append(rock)
 if k==1:
  for i in range(92):
   x,y=r.uniform(-8,8),r.uniform(-3,7)
   h=r.uniform(.15,2.7)*min(1,abs(x-1.4)*.69)*min(1,(y+3)*.42)
   b.ops.mesh.primitive_cube_add(size=1,location=(x,y,0))
   o=b.context.object;o.scale=(r.uniform(.04,.53),r.uniform(.14,.47),h*2)
   o.rotation_euler=(r.uniform(-.2,.2),r.uniform(-1.1,.48),r.uniform(-1,1))
   o.data.materials.append(rock)
   bevel=o.modifiers.new('bevel','BEVEL');bevel.width=.022
  for i in range(7):
   b.ops.mesh.primitive_cube_add(size=1,location=(r.uniform(-3,4),r.uniform(-4,1),.01))
   o=b.context.object;o.scale=(1.66,.5,.048);o.rotation_euler.z=.4
   o.data.materials.append(rock)
 else:
  for i in range(16):
   x=r.uniform(-10,10);y=r.uniform(.65,8)
   sc=r.uniform(1,2.6)
   hills(x,y,0,(sc*1.16,sc,sc*r.uniform(.6,1.2)*min(1,abs(x-1.4)*.31)),5,True)
  for i in range(74):
   x,y=r.uniform(-4,4),r.uniform(-4.8,.8)
   sc=r.uniform(.025,.37)
   hills(x,y,0,(sc*1.31,sc,sc*r.uniform(.23,.99)),2,False)
  if k==0:hills(0,-2,-.33,(8,7,.31),6,False)
 # Mist
 b.ops.mesh.primitive_cube_add(size=66)
 a=b.data.materials.new('Mist');a.use_nodes=True;t=a.node_tree
 t.nodes.remove(t.nodes.get('Principled BSDF'))
 p=t.nodes.new('ShaderNodeVolumeScatter')
 p.inputs['Density'].default_value=.051;p.inputs['Anisotropy'].default_value=.48
 p.inputs['Color'].default_value=(*sky,1)
 t.links.new(p.outputs[0],t.nodes.get('Material Output').inputs['Volume'])
 b.context.object.data.materials.append(a)
 for pt,color,pow,size in [((2,2,2.3),sun,1800,2.2),((-3,-2,4),sky,720,3)]:
  b.ops.object.light_add(type='AREA',location=pt)
  o=b.context.object;o.rotation_euler=(Vector((0,-2,0))-Vector(pt)).to_track_quat('-Z','Y').to_euler()
  o.data.energy=pow;o.data.color=color;o.data.size=size
 b.ops.object.camera_add(location=(0,-6,1.16));cam=b.context.object;s.camera=cam;cam.data.lens=30
 cam.rotation_euler=(Vector((0,0,.6))-cam.location).to_track_quat('-Z','Y').to_euler()
 b.ops.render.render(write_still=True)
for i in range(3):build(i)
