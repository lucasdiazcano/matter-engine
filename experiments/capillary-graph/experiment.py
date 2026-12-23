"""Create deterministic physical trajectory, numerical validation and display data."""
import json,math
from pathlib import Path
import numpy as np
from network import Network,Edge,Front,independent

u=lambda x:x*1e-6
Y=Network(2,[Edge(0,1,.002,u(100))],[Front(1,.006,u(100),.0015),Front(1,.006,u(120),.0015)])
edges=[Edge(0,1,.003,u(149)),Edge(0,2,.003,u(125))]
fronts=[Front(1,.006,u(79),.0015),Front(2,.006,u(139),.0015)]
closed=Network(3,edges,fronts)
opened=Network(3,edges+[Edge(1,2,.004,u(145))],fronts)
N=145
result={}
def compare(net,sol,t):
    p=[];edge_flow=[];front_flow=[];vol=[];mass=[];energy=[];re=[];ca=[]
    baseline=net.area@net.initial
    for k in t:
        y=sol.sol(k);x=y[:-1];P,Q,Qf,Qin,R,D,W=net.state(x)
        p.append(P);edge_flow.append(Q*1e9);front_flow.append(Qf*1e9)
        vol.append(y[-1]*1e9)
        mass.append(float(abs(y[-1]-(net.area@x-baseline))))
        energy.append(float(abs(D-W)/W))
        re.append(float(np.max(1000*(Qf/net.area)*2*net.r/net.mu)))
        ca.append(float(np.max(net.mu*(Qf/net.area)/net.gamma)))
        assert np.max(abs(R))/Qin<1e-10
    return dict(x_mm=(sol.sol(t)[:-1].T*1e3).tolist(),pressure_pa=np.array(p).tolist(),
                edge_flow_ul_s=np.array(edge_flow).tolist(),front_flow_ul_s=np.array(front_flow).tolist(),
                added_volume_ul=vol,mass_error_m3=max(mass),energy_relative_error=max(energy),
                max_re=max(re),max_ca=max(ca))

for name,n in [('Y',Y),('closed',closed),('open',opened)]:
    sol=n.integrate();fine=n.integrate(rtol=1e-12,method='Radau',max_step=.015)
    t=np.linspace(0,min(sol.t[-1],fine.t[-1]),151)
    d=compare(n,sol,t)
    d['time_to_first_breakthrough_s']=float(sol.t[-1])
    d['first_front']=int(np.argmax(sol.y[:-1,-1]/n.lengths))
    d['cross_solver_max_position_error_m']=float(np.max(abs(sol.sol(t)[:-1]-fine.sol(t)[:-1])))
    d['cross_solver_event_error_s']=float(abs(sol.t[-1]-fine.t[-1]))
    result[name]=d
# shared time before ANY front breaks, and no continuation past event
coeff=Y.r*Y.gamma*math.cos(Y.theta)/(2*Y.mu)
indy_times=(Y.lengths**2-Y.initial**2)/coeff
ys=Y.integrate();tc=min(ys.t[-1],min(indy_times))
yt=np.linspace(0,tc,N)
c=compare(Y,ys,yt)
yd=dict(t_s=yt.tolist(),connected=c,independent_x_mm=(independent(Y,yt)*1e3).tolist(),
        independent_breakthrough_s=indy_times.tolist(),connected_breakthrough_s=ys.t[-1])
a,b=closed.integrate(),opened.integrate()
t=np.linspace(0,min(a.t[-1],b.t[-1]),N)
cd,od=compare(closed,a,t),compare(opened,b,t)
def meta(n):return dict(edges=[dict(a=e.a,b=e.b,length_mm=e.length*1e3,radius_mm=e.radius*1e3) for e in n.edges],
    fronts=[dict(node=f.node,length_mm=f.length*1e3,radius_mm=f.radius*1e3,initial_mm=f.initial*1e3) for f in n.fronts])
data=dict(y=yd,loop=dict(t_s=t.tolist(),closed=cd,opened=od),graph=dict(y=meta(Y),closed=meta(closed),opened=meta(opened)))
Path('data.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
# no exploratory candidate selected on unreported criterion: test two rounded fixtures,
# one alternative branch state is rejected for reversal.
metrics=dict(cases={k:{i:v for i,v in d.items() if i not in ('x_mm','pressure_pa','edge_flow_ul_s','front_flow_ul_s','added_volume_ul')} for k,d in result.items()},
    y_common_end_s=float(tc),y_connected_mm=c['x_mm'][-1],y_independent_mm=yd['independent_x_mm'][-1],
    loop_common_end_s=float(t[-1]),loop_closed_mm=cd['x_mm'][-1],loop_open_mm=od['x_mm'][-1],
    loop_bridge_flow_range_ul_s=[float(np.min(np.array(od['edge_flow_ul_s'])[:,-1])),float(np.max(np.array(od['edge_flow_ul_s'])[:,-1]))],
    y_initial_mm=(Y.initial*1e3).tolist(),
    max_front_bond_number=max(float(1000*9.81*r*r/.035) for r in np.r_[Y.r,closed.r]),
    mu=Y.mu,gamma=Y.gamma,theta_deg=math.degrees(Y.theta))
Path('metrics.json').write_text(json.dumps(metrics,indent=2)+'\n');print(json.dumps(metrics,indent=2))
