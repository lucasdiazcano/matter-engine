"""Native CPU Cycles heat-density visualization and metre-scale contour GLB."""
import sys, json, math, time, resource
from pathlib import Path
import numpy as np
import bpy
from mathutils import Vector, Matrix
sys.path.insert(0,str(Path(__file__).parent))
from heat import demo
p=demo()
out=Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(parents=True,exist_ok=True)
data=json.loads(Path(sys.argv[sys.argv.index('--')+2]).read_text())
radii=data['contour_radii']
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=96;sc.cycles.use_denoising=False;sc.cycles.seed=713;sc.cycles.volume_step_rate=.65
sc.render.resolution_x=1280;sc.render.resolution_y=720;sc.render.resolution_percentage=100;sc.render.fps=24;sc.frame_start=1;sc.frame_end=193
sc.unit_settings.system='METRIC';sc.unit_settings.scale_length=.001
sc.view_settings.view_transform='AgX'
sc.world=bpy.data.worlds.new('Night');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.012,.024,.046,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.32
angle=.55;F=Vector((-math.sin(angle)*.82,-.32,math.cos(angle)*.82)).normalized();right=F.cross(Vector((0,1,0))).normalized();up=right.cross(F).normalized()
bpy.ops.object.camera_add(location=-F*16);cam=bpy.context.object;cam.rotation_euler=Matrix((right,up,-F)).transposed().to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=12.;sc.camera=cam
# A stable dark world, no arbitrary physical glowing claim; shader transfer
# maps normalized excess heat to false color and optical density.
def mathnode(nodes,links,op,a,b=None):
    n=nodes.new('ShaderNodeMath');n.operation=op
    for i,x in enumerate((a,b)):
        if x is None:continue
        if isinstance(x,(float,int)):n.inputs[i].default_value=x
        else:links.new(x,n.inputs[i])
    return n.outputs[0]
def volume_mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;n.clear();l=m.node_tree.links
    out=n.new('ShaderNodeOutputMaterial');v=n.new('ShaderNodeVolumePrincipled');uv=n.new('ShaderNodeTexCoord')
    sub=n.new('ShaderNodeVectorMath');sub.operation='SUBTRACT';l.new(uv.outputs['Generated'],sub.inputs[0]);sub.inputs[1].default_value=(.5,.5,.5)
    scale=n.new('ShaderNodeVectorMath');scale.operation='SCALE';scale.inputs[3].default_value=7.2;l.new(sub.outputs[0],scale.inputs[0])
    dot=n.new('ShaderNodeVectorMath');dot.operation='DOT_PRODUCT';l.new(scale.outputs[0],dot.inputs[0]);l.new(scale.outputs[0],dot.inputs[1])
    exp=mathnode(n,l,'EXPONENT',mathnode(n,l,'MULTIPLY',dot.outputs['Value'],-.5))
    amp=n.new('ShaderNodeValue');amp.label='Relative peak';amp.outputs[0].default_value=1
    density=mathnode(n,l,'MULTIPLY',exp,amp.outputs[0]);atten=mathnode(n,l,'MULTIPLY',density,13.)
    intensity=mathnode(n,l,'DIVIDE',mathnode(n,l,'LOGARITHM',mathnode(n,l,'ADD',mathnode(n,l,'MULTIPLY',density,900),1),math.e),math.log(901.))
    ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements.remove(ramp.color_ramp.elements[1])
    for i,(x,c) in enumerate([(0.,(.006,.025,.07,1)),(.45,(.045,.34,.58,1)),(.75,(.35,.8,1,1)),(1.,(1,.89,.57,1))]):
        e=ramp.color_ramp.elements[0] if i==0 else ramp.color_ramp.elements.new(x);e.position=x;e.color=c
    l.new(intensity,ramp.inputs['Fac']);l.new(atten,v.inputs['Density']);v.inputs['Color'].default_value=(.17,.28,.4,1);l.new(ramp.outputs['Color'],v.inputs['Emission Color'])
    # Emission per geometric unit; this is a display transfer function.
    l.new(mathnode(n,l,'MULTIPLY',density,22.),v.inputs['Emission Strength']);l.new(v.outputs['Volume'],out.inputs['Volume'])
    return m,amp.outputs[0]
def shell_mat(name,inner):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;n.clear();l=m.node_tree.links
    o=n.new('ShaderNodeOutputMaterial');tr=n.new('ShaderNodeBsdfTransparent');em=n.new('ShaderNodeEmission');em.inputs[0].default_value=(.09,.40,.78,1) if inner else (.055,.21,.4,1);em.inputs[1].default_value=.6 if inner else .35
    f=n.new('ShaderNodeFresnel');f.inputs['IOR'].default_value=1.10
    fac=mathnode(n,l,'ADD',mathnode(n,l,'MULTIPLY',f.outputs['Fac'],.48),.035 if inner else .015)
    mix=n.new('ShaderNodeMixShader');l.new(fac,mix.inputs[0]);l.new(tr.outputs[0],mix.inputs[1]);l.new(em.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],o.inputs['Surface']);return m
def pose(t,e):return np.sqrt(p['sigma']**2+2*t*e)
def physical(frame):return min((frame-1)/167,1)*p['end']
objects=[];contours=[];native_meta={'rows':[]}
for kind,center in [('iso',-right*2.95),('anis',right*2.95)]:
    eigen=np.full(3,np.mean(p['eigen'])) if kind=='iso' else p['eigen'];R=np.eye(3) if kind=='iso' else p['axes']
    quat=Matrix(R.tolist()).to_quaternion()
    bpy.ops.mesh.primitive_cube_add(size=2,location=center);volume=bpy.context.object;volume.name=kind+'HeatVolume';volume.rotation_mode='QUATERNION';volume.rotation_quaternion=quat
    mat,amp=volume_mat(kind+'Volume');volume.data.materials.append(mat)
    local=[]
    for i,r in enumerate(radii):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=48,radius=1,location=center);ob=bpy.context.object;ob.name=kind+('50' if i==0 else '90');ob.rotation_mode='QUATERNION';ob.rotation_quaternion=quat;ob.data.materials.append(shell_mat(ob.name,i==0))
        for face in ob.data.polygons:face.use_smooth=True
        local.append((ob,r));contours.append((ob,r,kind,eigen,quat,center))
    for frame in range(1,194):
        t=physical(frame);sd=pose(t,eigen);peak=p['sigma']**3/np.prod(sd)
        volume.scale=tuple(sd*3.6);volume.keyframe_insert(data_path='scale',frame=frame)
        amp.default_value=float(peak);amp.keyframe_insert(data_path='default_value',frame=frame)
        for ob,r in local:
            ob.scale=tuple(sd*r);ob.keyframe_insert(data_path='scale',frame=frame)
    objects.append((volume,eigen,amp,local))
for frame in range(1,194):
    sc.frame_set(frame);t=physical(frame)
    for volume,e,amp,local in objects:
        sd=pose(t,e);err=float(np.max(np.abs(np.array(volume.scale)-sd*3.6)))
        pe=abs(amp.default_value-p['sigma']**3/np.prod(sd))
        ce=max(float(np.max(np.abs(np.array(ob.scale)-sd*r))) for ob,r in local)
        native_meta['rows'].append(dict(frame=frame,t=t,object=volume.name,volume_scale_error_mm=err,contour_scale_error_mm=ce,peak_error=pe))
# Native witness stills at the initial intermediate and end stages.
sc.frame_set(168);bpy.ops.wm.save_as_mainfile(filepath=str(out/'Heat-Field.blend'))
for frame in [65,168]:
    sc.frame_set(frame);sc.render.filepath=str(out/f'native-{frame}.png');start=time.monotonic();bpy.ops.render.render(write_still=True);native_meta[f'render_{frame}_s']=time.monotonic()-start
native_meta['peak_rss_kib']=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
# Export only diagnostic contour geometry in actual metres. No volume
# shader transfer; consumers must render the field separately.
for ob in bpy.context.selected_objects:ob.select_set(False)
export=[]
for _,r,kind,eigen,quat,center in contours:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=48,radius=1,location=center*.001)
    ob=bpy.context.object;ob.name=kind+('50_contour' if r==radii[0] else '90_contour');ob.rotation_mode='QUATERNION';ob.rotation_quaternion=quat
    for face in ob.data.polygons:face.use_smooth=True
    mat=bpy.data.materials.new(ob.name+' GLB');mat.use_nodes=True;bs=mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(.12,.48,.86,1) if r==radii[0] else (.08,.23,.55,1);bs.inputs['Metallic'].default_value=.25;bs.inputs['Roughness'].default_value=.28;bs.inputs['Alpha'].default_value=.25 if r==radii[0] else .09
    mat.surface_render_method='DITHERED';ob.data.materials.append(mat)
    # Adaptive linear scale keyframes: actual radius tolerance, including
    # interior of every frame interval; endpoints share fixed physical clock.
    exact=np.array([pose(physical(frame),eigen)*r*.001 for frame in range(1,194)])
    keys={0,192,167}
    def refine(a,b):
        if b-a<=1:return
        u=np.arange(a+1,b);pred=exact[a]+((u-a)/(b-a))[:,None]*(exact[b]-exact[a]);rel=np.max(np.abs(pred-exact[u])/exact[u],axis=1);i=int(np.argmax(rel))
        if rel[i]>.0007:
            k=int(u[i]);keys.add(k);refine(a,k);refine(k,b)
    refine(0,167);refine(167,192)
    for i in sorted(keys):
        ob.scale=tuple(exact[i]);ob.keyframe_insert(data_path='scale',frame=i+1)
    for curve in ob.animation_data.action.fcurves:
        for k in curve.keyframe_points:k.interpolation='LINEAR'
    export.append((ob,r,kind,eigen,sorted(keys)))
# Selection only, scene mode packs animations; Blender may sample them.
bpy.ops.object.select_all(action='DESELECT')
for ob,*_ in export:ob.select_set(True)
bpy.context.view_layer.objects.active=export[0][0]
sc.frame_set(1);sc.unit_settings.scale_length=1.
native_meta['export_keys']={ob.name:keys for ob,_,_,_,keys in export}
bpy.ops.export_scene.gltf(filepath=str(out/'Heat-Contours.glb'),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='SCENE',export_force_sampling=False,export_yup=True,export_frame_range=True)
(out/'native-validation.json').write_text(json.dumps(native_meta,indent=2))
