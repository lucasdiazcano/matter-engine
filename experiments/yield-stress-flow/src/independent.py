import json, subprocess, math
from scipy.integrate import quad
rows=json.loads(subprocess.check_output(['node','independent.mjs']))
ev=eq=0.
for row in rows:
 p=row['p'];R=p['radius'];g=p['gradient'];K=p['consistency'];n=p['index'];Y=p['yieldStress']
 rp=min(R,Y/g)
 def shear(r):return max(0,(g*r-Y)/K)**(1/n)
 def u(r):return quad(shear,max(r,rp),R,epsabs=1e-12,epsrel=1e-11)[0]
 Q=quad(lambda r:2*math.pi*r*u(r),0,R,points=[rp],epsabs=1e-12,epsrel=1e-10)[0]
 eq=max(eq,abs(Q-row['Q'])/max(abs(Q),1e-30))
 for r,v in row['points']:ev=max(ev,abs(v-u(r))/max(row['peak'],1e-30))
print(json.dumps({'profiles':len(rows),'velocity_queries':len(rows)*21,'max_velocity_error_over_peak':ev,'max_relative_flow_error':eq},indent=2))
assert ev<1e-9 and eq<1e-8
