import json, math, time
import numpy as np
from acoustic import *
m,ps=fixture()
rng=np.random.default_rng(72431)
n=120
# Each population has independent, repeatable positions. No point crosses the walls.
# Enforce a minimum transverse separation greater than the physical diameter
# so that independent trajectories cannot produce geometric collisions.
yz=[]
while len(yz)<2*n:
    candidate=rng.uniform([-.00048,-.00033],[.00048,.00033])
    if not yz or np.min(np.linalg.norm(np.array(yz)-candidate,axis=1))>2*ps[0].radius:
        yz.append(candidate)
positions=np.column_stack([rng.uniform(.000012,.002238,2*n),np.array(yz)]).reshape(2,n,3)
x=positions[:,:,0]
times=np.linspace(0,9.1,120)
frames=[]; result={}
for i,p in enumerate(ps):
    x0=x[i]
    exact_end=exact(x0,times[-1],m,p)
    errors={str(n):max(float(np.max(np.abs(integrate(x0,t,m,p,n)-exact(x0,t,m,p)))) for t in (0.5,1,2,4,8,9.1)) for n in (30,60,120,240,480)}
    def distance(z,positive):
        offset=.5 if positive else 0
        q=m.k*z/math.pi-offset
        return np.abs(q-np.round(q))*math.pi/m.k
    initial=distance(x0,i==0); end=distance(exact_end,i==0)
    result[str(i)]={'contrast':contrast(m,p),'peak_speed_m_s':speed(m,p),'ka':m.k*p.radius,
        'viscous_layer_over_radius':math.sqrt(2*m.viscosity/(m.density*2*math.pi*m.frequency))/p.radius,
        'rk4_max_error_m':errors,'initial_median_distance_um':float(np.median(initial)*1e6),
        'final_median_distance_um':float(np.median(end)*1e6),'wrong_target_median_um':float(np.median(distance(exact_end,i!=0))*1e6),
        'within_12um_initial':int(np.sum(initial<12e-6)),'within_12um_final':int(np.sum(end<12e-6)),
        'energy_increase_max_j':float(max(0,np.max(np.diff([potential(exact(x0,t,m,p),m,p) for t in times],axis=0))))}
for t in times:
    q=positions.copy()
    for i,p in enumerate(ps): q[i,:,0]=exact(x[i],t,m,p)
    q[:,:,0]-=.001125
    frames.append((q*1000).round(8).tolist())
yz=np.array(yz);dist=np.linalg.norm(yz[:,None,:]-yz[None,:,:],axis=2);np.fill_diagonal(dist,np.inf)
result['minimum_transverse_separation_um']=float(np.min(dist)*1e6)
result['medium']=vars(m); result['particle_count']=2*n;result['time_s']=float(times[-1])
result['negative_control_pressure_off']=max(float(np.max(np.abs(exact(x[i],times[-1],Medium(pressure=0),p)-x[i]))) for i,p in enumerate(ps))
result['half_pressure_speed_ratio']=speed(Medium(pressure=m.pressure/2),ps[0])/speed(m,ps[0])
result['half_radius_speed_ratio']=speed(m,Sphere(ps[0].radius/2,ps[0].density,ps[0].compressibility))/speed(m,ps[0])
result['initial_volume_fraction']=float(2*n*4*np.pi*ps[0].radius**3/3/(.00225*.001*.0007))
print(json.dumps(result,indent=2))
open('metrics.json','w').write(json.dumps(result,indent=2)+'\n')
open('frames.json','w').write(json.dumps({'times':times.tolist(),'frames':frames},separators=(',',':'))+'\n')
