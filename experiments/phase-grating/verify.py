"""Independent SciPy Bessel + full 2D complex FFT of crossed Gaussian grating."""
import json,sys,pathlib,time
import numpy as np
from scipy.special import jv
from scipy.optimize import brentq
p=pathlib.Path(sys.argv[1]);a=json.loads((p/'model.json').read_text())
err=0.;energy=0.
for row in a['rows']:
 m=row['m']
 for n,x,y in row['orders']:
  err=max(err,abs(x-jv(n,m)**2),abs(y-jv(n,m*.82)**2))
 energy=max(energy,abs(row['energy']-1.))
# Nonseparable independent actual 2D FFT, finite square Gaussian pupil.
N=2048;dx=1/32;x=(np.arange(N)-N/2)*dx;X,Y=np.meshgrid(x,x);root=brentq(lambda t:jv(0,t),2,3)
beam=np.exp(-(X*X+Y*Y)/25)
field=beam*np.exp(1j*root*(np.cos(2*np.pi*X)+.82*np.cos(2*np.pi*Y)))
power=np.abs(np.fft.fftshift(np.fft.fft2(field)))**2/(N*N*np.sum(abs(beam)**2));f=np.fft.fftshift(np.fft.fftfreq(N,dx))
e2=0
for i in range(-5,6):
 for j in range(-5,6):
  q=power[np.ix_((f>=j-.5)&(f<j+.5),(f>=i-.5)&(f<i+.5))].sum();e2=max(e2,float(abs(q-jv(i,root)**2*jv(j,root*.82)**2)))
print('errors',err,energy,e2);target=a['target'];assert err<1e-11 and energy<1e-11 and e2<1e-11
out={'rows':len(a['rows']),'orders_checked':len(a['rows'])*17*2,'scipy_bessel_max_error':err,'energy_max_error':energy,'independent_2d_fft_energy':float(power.sum()),'independent_2d_order_max_error':e2,'root_scipy':root,'target':target,'flat_energy':a['flat'],'angle_first_deg':{str(int(l*1e9+.5)):float(np.degrees(np.arcsin(l/20e-6))) for l in [450e-9,532e-9,633e-9]}}
(p/'physics.json').write_text(json.dumps(out,indent=2)+'\n');print(json.dumps(out,indent=2))
