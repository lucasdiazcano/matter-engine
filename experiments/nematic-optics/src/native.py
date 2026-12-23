"""Synthetic computed spectral colors as emissive proxies, not birefringent path tracing."""
import bpy,math,sys,json,time,resource
from pathlib import Path
from mathutils import Vector
import numpy as np

src,outdir=sys.argv[sys.argv.index("--")+1:]
out=Path(outdir);d=json.loads(Path(src).read_text());idx=40
state=d['clips'][idx];cell=state['cells'][5]
start=time.perf_counter()
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=144;scene.cycles.use_denoising=False
scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
scene.world.color=(.055,.075,.100)
scene.view_settings.view_transform='AgX'
exports=[]
def material(name,color,metal=0,rough=.3,emission=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1)
    p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
    if emission is not None:
        p.inputs['Emission Color'].default_value=(*emission,1)
        p.inputs['Emission Strength'].default_value=1.0
        p.inputs['Specular IOR Level'].default_value=.025
    return m
steel=material('Brushed Titanium',(.14,.18,.21),.86,.25)
dark=material('Anodized housing',(.025,.033,.045),.65,.33)
gold=material('Brass alignment rail',(.50,.29,.10),.85,.23)
rod=material('Director glyphs',(.13,.50,.60),.5,.23)
floor_mat=material('Slate plinth',(.013,.021,.03),.25,.4)
def block(name,loc,dim,mat,bevel=.03,export=True):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object;o.name=name;o.dimensions=dim
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(mat)
    if bevel:
        m=o.modifiers.new('Bevel','BEVEL');m.width=bevel;m.segments=3
        bpy.ops.object.modifier_apply(modifier=m.name)
    if export:exports.append(o)
    return o
# Two rows of independent specimens. Light color is the predicted transmitted
# RGB already calculated by the nematic/Jones model, not a Cycles optical solver.
for row in range(2):
    y=-1.9+row*1.08
    block('Fixed reference rack' if row==0 else 'Reoriented rack',(0,y,.09),(8.3,1.00,.16),dark,.075)
    for j,c in enumerate(state['cells']):
        x=(j-5)*.72;rgb=d['frozen'][j]['rgb'] if row==0 else c['rgb']
        block('Cell frame',(x,y,.23),(.68,.86,.16),steel,.035)
        m=material(f'Predicted transmission {row}-{j}',tuple(.05*x for x in rgb),.05,.25,rgb)
        o=block('Optical window',(x,y,.327),(.59,.76,.055),m,.02)
        o['thickness_um']=c['um'];o['B_ratio_local']=0. if row==0 else c['b']
        o['model_linear_rgb']=rgb;o['mode']='fixed orientation' if row==0 else 'free equilibrium'
# Enlarged molecular orientation glyph model, separate physical scale.
center=Vector((0,1.05,1.65));zc=2.60
for z in [-1.4,1.4]:
    for y in [-1.13,1.13]:block('Anchoring rail',center+Vector((0,y,z)),(4.1,.10,.07),steel,.014)
    for x in [-2.,2.]:block('Anchoring rail',center+Vector((x,0,z)),(.10,2.26,.07),steel,.014)
    for j in range(8):block('Alignment groove',center+Vector((0,(j-3.5)*.28,z)),(3.88,.022,.026),gold,.006)
# Each glyph is a closed smooth ellipsoid; actual principal axis is the model director.
vertices=[];faces=[];tilts=[];ranges=[];segments=12;bands=8
for k in range(9):
    angle=cell['theta'][2*k];axis=Vector((math.cos(angle),0,math.sin(angle)))
    ea=Vector((0,1,0));eb=axis.cross(ea)
    for i in range(8):
      for j in range(3):
        c=center+Vector(((i-3.5)*.46,(j-1)*.72,-1.33+2.66*k/8))
        first=len(vertices)
        def add(v):vertices.append(tuple(v));tilts.append(angle)
        add(c-.149*axis)
        for r in range(1,bands):
          a=math.pi*r/bands
          for t in range(segments):
            b=2*math.pi*t/segments
            add(c-.149*math.cos(a)*axis+.032*math.sin(a)*(math.cos(b)*ea+math.sin(b)*eb))
        pole=len(vertices);add(c+.149*axis)
        for t in range(segments):faces.append((first,first+1+(t+1)%segments,first+1+t))
        for r in range(bands-2):
          for t in range(segments):
            a=first+1+r*segments+t;b=first+1+r*segments+(t+1)%segments
            faces.append((a,b,b+segments,a+segments))
        last=first+1+(bands-2)*segments
        for t in range(segments):faces.append((last+t,last+(t+1)%segments,pole))
        ranges.append((first,pole,tuple(axis)))
mesh=bpy.data.meshes.new('Director orientation geometry');mesh.from_pydata(vertices,[],faces);mesh.update()
# Guarantee normals outward before exporting.
import bmesh
bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
obj=bpy.data.objects.new('Nematic director field',mesh);scene.collection.objects.link(obj);obj.data.materials.append(rod);exports.append(obj)
for p in mesh.polygons:p.use_smooth=True
attr=mesh.attributes.new('_DIRECTOR_TILT','FLOAT','POINT');attr.data.foreach_set('value',np.array(tilts,dtype=np.float32))
check=np.empty(len(tilts),np.float32);attr.data.foreach_get('value',check)
angle_error=float(np.max(abs(check-tilts)))
# Principal axis readback from the actual end poles.
axis_error=0
for a,b,axis in ranges:
    v=(mesh.vertices[b].co-mesh.vertices[a].co).normalized()
    axis_error=max(axis_error,(v-Vector(axis)).length)
block('Lab platform',(0,0,-.08),(9.4,6.0,.18),floor_mat,.13,False)
block('Studio floor',(0,0,-.29),(200,200,.2),floor_mat,.04,False)
def aim(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
for loc,energy,size,col in [((0,-5,8),2100,5,(1,.88,.74)),((-5,3,6),1800,4,(.62,.84,1)),((5,4,7),2200,4,(.72,.85,1))]:
    bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.data.energy=energy;l.data.size=size;l.data.color=col;aim(l,(0,0,.7))
bpy.ops.object.camera_add(location=(7,-12,11));cam=bpy.context.object;aim(cam,(0,-.1,1.0));cam.data.type='ORTHO';cam.data.ortho_scale=14.0;scene.camera=cam
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(out/'Nematic-optical-lab.png')
bpy.ops.render.render(write_still=True)
elapsed=time.perf_counter()-start
bpy.ops.object.select_all(action='DESELECT')
for o in exports:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(out/'Nematic-optical-lab.glb'),export_format='GLB',use_selection=True,export_attributes=True,export_extras=True)
(out/'native.json').write_text(json.dumps(dict(version=bpy.app.version_string,frame=idx,B_ratio=state['field'],
    center_tilt_deg=cell['amplitude']*180/math.pi,model_glyphs=len(ranges),glyph_vertices=len(vertices),
    angle_error=angle_error,axis_error=axis_error,render_seconds=elapsed,samples=144,
    peak_rss_kib=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,objects=len(exports)),indent=2))
