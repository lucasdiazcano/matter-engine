from pathlib import Path
import numpy as np
for sigma in (0,25):
    a=np.load(f'lut-{sigma}.npy')
    assert a.shape==(193,641,3) and np.isfinite(a).all()
    Path(f'gpu').mkdir(parents=True,exist_ok=True)
    a.astype('<f4').tofile(f'gpu/lut-{sigma}.bin')
