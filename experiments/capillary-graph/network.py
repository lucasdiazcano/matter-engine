"""Quasi-steady piston-front imbibition in a prewetted hydraulic graph.

SI units. All fixed edges are completely liquid-filled; moving front edges
are vented to a common gas pressure of zero. Massless junctions and smooth
circular capillaries, no inertia/gravity, wetting films, entry barriers,
receding contact-angle law, trapped gas or post-breakthrough topology.
"""
from dataclasses import dataclass
import math
import numpy as np
from scipy.integrate import solve_ivp

@dataclass(frozen=True)
class Edge:
    a: int
    b: int
    length: float
    radius: float

@dataclass(frozen=True)
class Front:
    node: int
    length: float
    radius: float
    initial: float

class Network:
    def __init__(self,n,edges,fronts,*,mu=.12,gamma=.035,theta=math.pi/6,
                 inlet=0.0):
        if type(n) is not int or not 2<=n<=128:raise ValueError("bad node count")
        self.n=n;self.edges=tuple(edges);self.fronts=tuple(fronts)
        self.mu=mu;self.gamma=gamma;self.theta=theta;self.inlet=inlet
        if not (all(math.isfinite(v) for v in (mu,gamma,theta,inlet))
                and mu>0 and gamma>0 and 0<=theta<math.pi/2):
            raise ValueError("invalid fluid")
        if not self.fronts or len(self.fronts)>128 or len(self.edges)>512:
            raise ValueError("invalid network size")
        graph=[set() for _ in range(n)]
        seen=set()
        def node(i):return type(i) is int and 0<=i<n
        def geometry(l,r):return math.isfinite(l) and math.isfinite(r) and l>0 and r>0
        for e in self.edges:
            key=tuple(sorted((e.a,e.b)))
            if not (node(e.a) and node(e.b) and e.a!=e.b and geometry(e.length,e.radius)) or key in seen:
                raise ValueError("bad wet edge")
            seen.add(key);graph[e.a].add(e.b);graph[e.b].add(e.a)
        reached={0};stack=[0]
        while stack:
            a=stack.pop()
            for b in graph[a]-reached:reached.add(b);stack.append(b)
        if len(reached)!=n:raise ValueError("disconnected wet graph")
        for f in self.fronts:
            if not (node(f.node) and geometry(f.length,f.radius) and math.isfinite(f.initial)
                    and 0<f.initial<f.length):
                raise ValueError("bad front")
        self.r=np.array([f.radius for f in self.fronts])
        self.area=np.pi*self.r**2
        self.lengths=np.array([f.length for f in self.fronts])
        self.initial=np.array([f.initial for f in self.fronts])
        self.pc=2*gamma*math.cos(theta)/self.r
        self.ge=np.array([math.pi*e.radius**4/(8*mu*e.length) for e in self.edges])
        self.gf0=np.pi*self.r**4/(8*mu)
        if not np.all(np.isfinite(np.r_[self.area,self.pc,self.ge,self.gf0])) or np.any(self.ge<=0) or np.any(self.gf0<=0):
            raise ValueError("unrepresentable geometry")
        # Constant wet graph Laplacian, including known inlet node 0.
        self.lap=np.zeros((n,n))
        for e,g in zip(self.edges,self.ge):
            self.lap[e.a,e.a]+=g;self.lap[e.b,e.b]+=g
            self.lap[e.a,e.b]-=g;self.lap[e.b,e.a]-=g
    def state(self,x,*,allow_reverse=False,_event_probe=False):
        x=np.asarray(x,dtype=float)
        # adaptive integrator may sample just beyond a terminal event; returned
        # trajectory is stopped at first breakthrough. Never clip a front.
        if x.shape!=self.initial.shape or not np.all(np.isfinite(x)) or np.any(x<=0) or (not _event_probe and np.any(x>self.lengths+1e-12)):
            raise ValueError("invalid front position")
        gf=self.gf0/x
        a=self.lap.copy();rhs=np.zeros(self.n)
        for f,g,pc in zip(self.fronts,gf,self.pc):
            a[f.node,f.node]+=g
            rhs[f.node]-=g*pc
        scale=float(np.max(np.diag(a)))
        if not math.isfinite(scale) or scale<=0:raise ValueError("ill-conditioned graph")
        mat=a[1:,1:]/scale
        if np.linalg.cond(mat)>1e12:raise ValueError("ill-conditioned wet graph")
        p=np.r_[self.inlet,np.linalg.solve(mat,(rhs[1:]-a[1:,0]*self.inlet)/scale)]
        q=np.array([g*(p[e.a]-p[e.b]) for e,g in zip(self.edges,self.ge)])
        qf=np.array([g*(p[f.node]+pc) for f,g,pc in zip(self.fronts,gf,self.pc)])
        if not allow_reverse and np.any(qf<=0):
            raise ValueError("unresolved non-advancing/receding front")
        residual=np.zeros(self.n)
        for e,v in zip(self.edges,q):residual[e.a]+=v;residual[e.b]-=v
        for f,v in zip(self.fronts,qf):residual[f.node]+=v
        inlet=residual[0]
        diss=float(np.sum(q*q/self.ge)+np.sum(qf*qf/gf))
        driving=float(self.inlet*inlet+np.dot(self.pc,qf))
        return p,q,qf,inlet,residual[1:],diss,driving
    def integrate(self,*,rtol=1e-9,method='DOP853',max_step=np.inf,tmax=100):
        if not (math.isfinite(rtol) and 1e-13<=rtol<=.01 and math.isfinite(tmax) and 0<tmax<=1e5 and max_step>0 and not math.isnan(max_step) and method in ('DOP853','Radau','RK45')):
            raise ValueError('invalid integration budget')
        def rhs(t,y):
            _,_,qf,q,*_=self.state(y[:-1],_event_probe=True)
            return np.r_[qf/self.area,q]
        def arrival(t,y):return float(np.min(self.lengths-y[:-1]))
        arrival.terminal=True;arrival.direction=-1
        sol=solve_ivp(rhs,(0,tmax),np.r_[self.initial,0.],events=arrival,
                      atol=np.r_[np.full(len(self.fronts),rtol*1e-4),rtol*1e-12],
                      rtol=rtol,method=method,dense_output=True,max_step=max_step)
        if not sol.success or len(sol.t_events[0])!=1:
            raise ValueError("first breakthrough not resolved")
        if abs(np.min(self.lengths-sol.y[:-1,-1]))>1e-9:raise ValueError("arrival error")
        return sol

def independent(net,t):
    """Analytic isolated-tube comparison with same inlet pressure."""
    t=np.asarray(t,dtype=float)
    if not np.all(np.isfinite(t)) or np.any(t<0) or np.any(net.pc+net.inlet<=0):
        raise ValueError("independent advancing solution unavailable")
    # Same formula as Washburn, including nonzero pressure at the inlet.
    coefficient=net.r*net.gamma*math.cos(net.theta)/(2*net.mu) + net.r**2*net.inlet/(4*net.mu)
    return np.sqrt(net.initial**2+t[...,None]*coefficient)
