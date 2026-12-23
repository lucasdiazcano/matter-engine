from pathlib import Path
import json,hashlib
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parents[1];e=root/'evidence';record=json.loads((e/'header-revision.json').read_text());result=[]
for row in record:
 fmt=row['fmt'];box=tuple(row['box']);replacement=Image.open(e/f'{fmt}-corrected-header.png').convert('RGB').crop(box)
 files=sorted((e/f'{fmt}-final').glob('*.png'));assert len(files)==192
 changed=0
 for i,p in enumerate(files):
    im=Image.open(p).convert('RGB')
    before=np.array(im);im.paste(replacement,box);after=np.array(im)
    different=np.any(before!=after,axis=2)
    changed+=int(different.sum())
    x0,y0,x1,y1=box
    different[y0:y1,x0:x1]=False
    assert not different.any()
    im.save(p,compress_level=3)
 result.append(dict(format=fmt,frames=len(files),changed_header_pixels=changed,box=box,outside_pixels_changed=0))
print(json.dumps(result,indent=2));(e/'header-application.json').write_text(json.dumps(result,indent=2))
