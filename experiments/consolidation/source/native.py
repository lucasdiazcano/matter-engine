"""Blender 4.3 witness, material codes are model variables, not photographic data."""
import bpy, json, math, sys, random
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parent.parent
frames=json.loads((root/'browser/frames.json').read_text())
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
def mat(name,c,metal=0,rough=.55,texture=False):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    n=m.node_tree.nodes; links=m.node_tree.links;bs=n.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(*c,1);bs.inputs['Metallic'].default_value=metal;bs.inputs['Roughness'].default_value=rough
    if texture:
        tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=75;tex.inputs['Detail'].default_value=3.1;tex.inputs['Roughness'].default_value=.8
        bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.35;bump.inputs['Distance'].default_value=.016
        links.new(tex.outputs['Fac'],bump.inputs['Height']);links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return m
steel=mat('Graphite steel',(.065,.084,.11),.7,.31)
brass=mat('Brass piston',(.52,.32,.12),.62,.27)
cyan=mat('Drain boundary',(.10,.49,.60),.35,.24)
water=mat('Collected volume indicator',(.07,.43,.7),.15,.20)
glass=mat('Gauge glass',(.53,.73,.85),0,.22);gbs=glass.node_tree.nodes.get('Principled BSDF');gbs.inputs['Transmission Weight'].default_value=.94;gbs.inputs['IOR'].default_value=1.45
def cylinder(name,x,y,z,r,h,m):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=h,location=(x,y,z))
    o=bpy.context.object;o.name=name;o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    for e in o.data.edges:
        va,vb=[o.data.vertices[i].co for i in e.vertices]
        if abs(va.z-vb.z)<1e-7:e.use_edge_sharp=True
    return o
frame=frames[96]
for j,v in enumerate(frame['columns']):
    x=(j-.5)*2.8;z=[3.2*(k/16-3*(k/16-s)) for k,s in enumerate(v['z'])]
    cylinder('Base',x,0,-.11,.94,.22,steel)
    cylinder('Piston',x,0,z[-1]+.075,.94,.14,brass)
    cylinder('Upper drain',x,0,z[-1]+.011,.98,.027,cyan)
    if j:cylinder('Lower drain',x,0,.02,.95,.04,cyan)
    for k,p in enumerate(v['p']):
        col=tuple(a*(1-p)+b*p for a,b in zip((.40,.25,.13),(.062,.45,.62)))
        m=mat(f'Pressure {j}:{k}',col,rough=.78,texture=True)
        o=cylinder(f'Column{j}-layer{k:02}',x,0,(z[k]+z[k+1])/2,.82,(z[k+1]-z[k])*.9995,m)
        # Actual normalized pore pressure on every vertex; depth uses separately displayed strain x3.
        a=o.data.attributes.new('_PRESSURE','FLOAT','POINT')
        a.data.foreach_set('value',[p]*len(o.data.vertices))
        o['reference_lower']=k/16;o['physical_lower']=v['z'][k];o['physical_upper']=v['z'][k+1]
    cylinder('Gauge support',x+1.06,0,-.09,.13,.18,steel)
    gauge=cylinder('Gauge vessel',x+1.06,0,.68,.103,1.25,glass)
    # Transparent envelope is an optical proxy, not a fluid domain.
    q=sum(v['drain']);cylinder('Collected volume',x+1.06,0,.055+q*1.18/2,.087,q*1.18,water)
    for i in range(6):cylinder('Gauge tick',x+1.06,0,.055+i*.25,.105,.008,steel)
    for a in [-1.8,-.33]:cylinder('Reference rail',x+.99*math.cos(a),.99*math.sin(a),1.59,.025,3.39,steel)
# Export scene solids before floor/lights. This static GLB uses material codes, not procedural Blender bump.
bpy.ops.export_scene.gltf(filepath=str(root/'deliver/consolidation.glb'),export_format='GLB',export_attributes=True)
floor=mat('Dark matte floor',(.018,.025,.037),0,.8)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.23));bpy.context.object.data.materials.append(floor)
def area(name,loc,c,power,size,target):
    d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=c
    o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
area('Warm softbox',(-3,-5,7),(1,.82,.65),1400,5,(0,0,1.6))
area('Blue rim',(4,3,6),(.38,.65,1),1800,4,(0,0,1.6))
area('Front fill',(1,-4,3),(.8,.9,1),500,3,(0,0,1.6))
bpy.ops.object.camera_add(location=(.7,-10,4.15));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,1.62))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=7.9;scene.camera=cam
scene.world.color=(.055,.055,.055);scene.render.engine='CYCLES';scene.cycles.samples=96;scene.cycles.use_denoising=False
scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(root/'deliver/native.png');scene.view_settings.view_transform='AgX'
bpy.ops.wm.save_as_mainfile(filepath=str(root/'deliver/consolidation.blend'))
bpy.ops.render.render(write_still=True)
