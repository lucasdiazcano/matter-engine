"""Analyze actual solved DEM states, not image-based motion guesses."""
import numpy as np,json,struct,math
from pathlib import Path
out={}
for root in [Path('sim'),Path('rough-sim'),Path('rough-replicate')]:
 state0=None
 for mode in ['low','high','high-halfdt']:
  p=root/mode;h=np.genfromtxt(p/'history.csv',delimiter=',',names=True)
  with open(p/'frames.bin','rb') as f: n,frames,sub,fields=struct.unpack('<IIII',f.read(16))
  a=np.memmap(p/'frames.bin',dtype='<f4',offset=16,mode='r',shape=(frames,sub,n,fields))
  assert np.isfinite(a).all()
  assert np.array_equal(a[:,:,:,3],np.broadcast_to(a[0,0,:,3],a[:,:,:,3].shape))
  if state0 is None:state0=np.array(a[0,0])
  else:assert np.array_equal(state0,a[0,0])
  en=h['trans_energy']+h['rot_energy']+h['potential']+h['elastic']
  qnorm=np.linalg.norm(a[:,:,:,10:14],axis=-1)
  assert np.max(np.abs(qnorm-1))<2e-7
  assert max(abs(h['mass']-h['mass'][0]))<1e-11
  shift=np.linalg.norm(a[:,2,:,:3]-a[:,0,:,:3],axis=-1)
  active=int(np.argmax(h['mean_speed']))
  m={'particles':int(n),'actual_frames':int(frames),'shutter_samples':int(sub),
    'mass_kg':float(h['mass'][0]),'max_mass_abs_error':float(max(abs(h['mass']-h['mass'][0]))),
    'max_quaternion_norm_error':float(np.max(abs(qnorm-1))),
    'initial_r95_m':float(h['r95'][0]),'initial_h99_m':float(h['h99'][0]),
    'final_r95_m':float(h['r95'][-1]),'final_r99_m':float(h['r99'][-1]),'max_extent_m':float(h['max_radius'][-1]),
    'final_h99_m':float(h['h99'][-1]),'final_mean_speed_m_s':float(h['mean_speed'][-1]),'max_overlap_over_radius':float(h['max_overlap'].max()),
    'initial_mechanical_energy_J':float(en[0]),'final_mechanical_energy_J':float(en[-1]),'maximum_relative_energy_vs_initial':float(en.max()/en[0]),
    'largest_step_relative_energy_increase':float(np.diff(en).max()/en[0]),
    'peak_mean_speed_m_s':float(h['mean_speed'][active]),'peak_motion_frame':active,
    'peak_frame_shutter_displacement_p95_m':float(np.quantile(shift[active],.95)),
    'peak_frame_shutter_displacement_max_m':float(np.max(shift[active])),
    'final_contacts':int(h['contacts'][-1])}
  out[f'{root.name}/{mode}']=m
for root in ['sim','rough-sim','rough-replicate']:
 a=out[root+'/low'];b=out[root+'/high'];c=out[root+'/high-halfdt']
 out[root+'/comparison']={'r95_reduction_percent':100*(1-b['final_r95_m']/a['final_r95_m']),
 'higher_friction_h99_increase_percent':100*(b['final_h99_m']/a['final_h99_m']-1),
 'halfdt_r95_relative_difference_percent':100*(c['final_r95_m']/b['final_r95_m']-1),
 'halfdt_h99_relative_difference_percent':100*(c['final_h99_m']/b['final_h99_m']-1)}
Path('metrics.json').write_text(json.dumps(out,indent=2))
for k,v in out.items():
 print(k, v if 'comparison' in k else {f:round(v[f],6) for f in ['final_r95_m','final_h99_m','final_mean_speed_m_s','max_overlap_over_radius','maximum_relative_energy_vs_initial','peak_mean_speed_m_s','peak_motion_frame','peak_frame_shutter_displacement_p95_m']})
