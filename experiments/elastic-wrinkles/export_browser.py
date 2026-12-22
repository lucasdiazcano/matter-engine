from pathlib import Path
import sys,struct
import numpy as np
root=Path(sys.argv[1]);dest=Path(sys.argv[2]);dest.mkdir(parents=True,exist_ok=True)
for name in ('uniaxial','biaxial'):
    raw=np.load(root/f'{name}.npz')['field'].astype('<f4')
    q=np.load(root/f'{name}-compact.npz')
    keys=q['indices'].astype('<u4');h=q['field'].astype('<f2')
    (dest/f'{name}.f32').write_bytes(raw.tobytes())
    (dest/f'{name}.wrk').write_bytes(struct.pack('<4sIII',b'WRK1',128,96,len(keys))+keys.tobytes()+h.tobytes())
