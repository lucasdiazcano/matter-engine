"""Independent x=0,y=0 spacetime trace, exact finite Fourier series."""
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from wave import modes
A,w,p,cg,k=modes((48,32,48))
mask=np.abs(A)>1e-10
# x=y=0, z varies in [-6,6].
ts=np.linspace(0,42,241);zs=np.linspace(-6,6,360)
coord=np.stack([np.full_like(zs,8),np.full_like(zs,6),zs+8],axis=1)
phase=np.exp(1j*coord@k[:,mask])
time=np.exp(-1j*w[mask,None]*ts[None,:])
C=(phase*(1j*A[mask]/A.size))@time
xi=C.real; amp=np.abs(C)
cmap=LinearSegmentedColormap.from_list("wave",["#efa954","#071223","#67cfee"])
fig,ax=plt.subplots(figsize=(10,5.4),dpi=170,facecolor="#080f1a")
ax.set_facecolor("#080f1a");ax.imshow(xi,origin='lower',extent=(0,42,-6,6),aspect='auto',cmap=cmap,vmin=-.045,vmax=.045,interpolation='bilinear')
ax.contour(ts,zs,amp,levels=[.014,.030],colors=['#c9d7e5','#f2f8ff'],linewidths=[.6,1.0],alpha=.7)
ax.set_xlabel("Model time (s)",color="#dae9f6");ax.set_ylabel("Height (m), x = y = 0",color="#dae9f6")
ax.tick_params(colors="#a8c0d9")
ax.set_title("Crests drift downward through a rising wave envelope",color="#f1f7fe",loc='left',fontsize=17,pad=15)
for spine in ax.spines.values():spine.set_color("#355168")
fig.text(.12,.02,"Cyan: positive ξz  ·  Amber: negative ξz  ·  White contours: complex envelope amplitude",color="#b7c9db",fontsize=9)
fig.tight_layout(rect=[0,.035,1,1]);fig.savefig("spacetime.png");plt.close(fig)
