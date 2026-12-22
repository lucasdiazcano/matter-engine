"""Local controlled short 3D solver timings; not a rendering or GPU benchmark."""
import argparse,json,os,subprocess,statistics,tempfile
from pathlib import Path

p=argparse.ArgumentParser()
p.add_argument("bindir",type=Path);p.add_argument("out",type=Path)
p.add_argument("--threads",type=int,default=6)
a=p.parse_args()
if not 1<=a.threads<=12:raise ValueError("bounded threads")
env=dict(os.environ,OMP_NUM_THREADS=str(a.threads))
rows={}
with tempfile.TemporaryDirectory() as tmp:
    for kind in ("double","isotropic"):
        records=[]
        for trial in range(4):
            d=Path(tmp)/f"{kind}-{trial}"
            subprocess.run([str(a.bindir.resolve()/f"barkley-{kind}"),"64","64","1","2",".003","2","broken",str(d)],env=env,check=True,stdout=subprocess.DEVNULL)
            data=json.loads((d/"timing.json").read_text())
            if trial:records.append(data)
        rows[kind]=dict(trials=records,median_seconds=statistics.median(x["seconds"] for x in records),array_bytes=records[0]["array_bytes"],threads=a.threads)
a.out.write_text(json.dumps(rows,indent=2)+"\n")
print(json.dumps(rows,indent=2))
