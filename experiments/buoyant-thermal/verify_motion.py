"""Verify actual decoded timestamps, content change, and explicit held tail."""
import json,hashlib,subprocess as sp
from pathlib import Path
import numpy as np

def check(path):
    info=json.loads(sp.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_streams","-show_frames",
        "-show_entries","stream=width,height,r_frame_rate,nb_frames:frame=best_effort_timestamp_time","-of","json",str(path)]))
    s=info["streams"][0];w,h=s["width"],s["height"]
    pts=np.array([float(f["best_effort_timestamp_time"]) for f in info["frames"]])
    assert len(pts)==85 and np.max(abs(pts-np.arange(85)/24))<1e-6
    vert=h>w;n=500 if vert else 540;pos=[(110,112),(110,700)] if vert else [(70,111),(670,111)]
    hashes=[];delta=[[],[]];previous=None
    with sp.Popen(["ffmpeg","-v","error","-i",str(path),"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=sp.PIPE) as p:
        for i in range(85):
            raw=p.stdout.read(w*h*3);assert len(raw)==w*h*3
            hashes.append(hashlib.sha256(raw).hexdigest())
            frame=np.frombuffer(raw,np.uint8).reshape(h,w,3)
            panel=[frame[y:y+n,x:x+n].astype(np.int16) for x,y in pos]
            if previous is not None:
                for j in range(2):delta[j].append(float(np.mean(abs(panel[j]-previous[j]))))
            previous=panel
        assert p.stdout.read(1)==b"" and p.wait()==0
    assert len(set(hashes[:61]))==61
    # First panel is the actual moving thermal. Zero Q at rest is intentional.
    assert np.sum(np.array(delta[0][:60])>.005)>55
    return dict(frames=len(pts),native_frames=61,held_frames=24,fps=24,resolution=[w,h],
        distinct_decoded_native_frames=len(set(hashes[:61])),
        panel_motion_mean=[float(np.mean(x[:60])) for x in delta],
        panel_motion_steps_above_005=[int(np.sum(np.array(x[:60])>.005)) for x in delta],
        held_tail_mean_diff=[float(np.mean(x[60:])) for x in delta],
        sha256=hashlib.sha256(path.read_bytes()).hexdigest())

if __name__=="__main__":
    files=sorted(Path("final").glob("*.mp4"))
    data={p.name:check(p) for p in files}
    Path("motion-verified.json").write_text(json.dumps(data,indent=2));print(json.dumps(data,indent=2))
