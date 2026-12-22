"""Generate static physical-field and wavelength-integrated LUT textures."""
from pathlib import Path
import numpy as np,json
from photoelastic import *
ROOT=Path(__file__).parent;OUT=ROOT/'generated';OUT.mkdir(exist_ok=True)
SIZE=512;N=4096;FMAX=1200.;MAX=8e-6
grid=(np.arange(SIZE)+.5-SIZE/2)/(SIZE*.5)
x,y=np.meshgrid(grid,-grid);m=x*x+y*y<.985**2
S=arc_stress(x[m]*RADIUS,y[m]*RADIUS,FMAX,nodes=64)
dp,theta=principal(S)
field=np.zeros((SIZE,SIZE,2),dtype='<f4')
field[m,0]=(S[0]-S[1])*STRESS_OPTIC*THICKNESS/MAX
field[m,1]=2*S[2]*STRESS_OPTIC*THICKNESS/MAX
assert np.linalg.norm(field,axis=-1).max()<1
lut,max_opd=spectral_lut(samples=N,max_opd=MAX)
out=np.ones((N,4),dtype='<f4');out[:,:3]=lut
field.tofile(OUT/'stress.bin');out.tofile(OUT/'spectral.bin')
(OUT/'meta.json').write_text(json.dumps(dict(size=SIZE,lutSize=N,force=FMAX,maxOpd=MAX),indent=2))
print('texture bytes',field.nbytes+out.nbytes)
