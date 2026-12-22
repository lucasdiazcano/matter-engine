"""Engineering witnesses, independently laid out in 16:9 and 9:16."""
import argparse,json,subprocess
import numpy as np
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
F="/usr/share/fonts/truetype/dejavu/DejaVuSans"
def font(n,b=False):return ImageFont.truetype(F+("-Bold" if b else "")+".ttf",n)
CASES={
 "viscosity":("BUOYANCY AND VISCOSITY","Same initial parcels, gravity term and scalar diffusivity",("low-render","vol","Lower viscosity  ν = .006"),("high-render","vol","Higher viscosity  ν = .032")),
 "schlieren":("TWO VIEWS OF THE SAME THERMAL","Same resolved scalar, concentration and gradient",("low-render","vol","Volume scattering / absorption"),("low-render","sch","Signed schlieren-like gradient")),
 "vortices":("A THERMAL GENERATES VORTEX STRUCTURES","Same solved field, 3D rotation-dominant diagnostic",("billows-render","vol","Pigment volume"),("q-native-render","","Q = 2 isosurface / not material")),
}
def image_path(folder,prefix,f):return Path(folder)/(f"{prefix+'-' if prefix else ''}{f:03d}.png")
def common_crop(sides):
    # A single fixed crop across all native states and both candidates.
    # Never track the moving object; leave a 12-pixel margin on visible data.
    lo=[10**9,10**9];hi=[0,0];size=None
    for folder,pre,_ in sides:
        for f in range(61):
            a=np.array(Image.open(image_path(folder,pre,f)).convert("RGB"))
            if size is None:size=a.shape[0]
            assert a.shape[0]==a.shape[1]==size
            mask=a.max(axis=2)>52
            y,x=np.where(mask)
            if x.size:
                lo=[min(lo[0],int(x.min())),min(lo[1],int(y.min()))]
                hi=[max(hi[0],int(x.max())+1),max(hi[1],int(y.max())+1)]
    if lo[0]>=hi[0]:return (0,0,size,size)
    side=min(size,max(hi[0]-lo[0],hi[1]-lo[1])+24)
    x0=max(0,min(size-side,round((lo[0]+hi[0]-side)/2)))
    y0=max(0,min(size-side,round((lo[1]+hi[1]-side)/2)))
    assert x0<=lo[0] and y0<=lo[1] and x0+side>=hi[0] and y0+side>=hi[1]
    return (x0,y0,x0+side,y0+side)

def compose(case,vertical,out):
    title,sub,*sides=CASES[case];w,h=(720,1280) if vertical else (1280,720)
    n=500 if vertical else 540
    pos=[(110,112),(110,700)] if vertical else [(70,111),(670,111)]
    crop=common_crop(sides)
    (out/f"{case}-crop.json").write_text(json.dumps({"common_fixed_crop":crop}))
    target=out/f"{case}-{'V' if vertical else 'H'}.mp4"
    if case=='vortices':hist=[json.loads(Path('billows/history.json').read_text())]*2
    else:hist=[json.loads(Path('multilo/history.json').read_text()),json.loads(Path('multihi/history.json').read_text()) if case=='viscosity' else json.loads(Path('multilo/history.json').read_text())]
    cmd=["ffmpeg","-v","error","-y","-f","rawvideo","-pixel_format","rgb24","-video_size",f"{w}x{h}","-framerate","24","-i","-","-c:v","libx264","-threads","4","-preset","medium","-crf","17","-pix_fmt","yuv420p","-movflags","+faststart",str(target)]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
        for j in range(85):
            f=min(j,60);plate=Image.new("RGB",(w,h),"#0b1523");d=ImageDraw.Draw(plate)
            d.text((30,17),title,font=font(23 if vertical else 28,True),fill="#edf3ff")
            d.text((30,53),sub,font=font(16 if vertical else 18),fill="#9eb2cb")
            for i,((folder,pre,label),(x,y)) in enumerate(zip(sides,pos)):
                image=Image.open(image_path(folder,pre,f)).convert("RGB").crop(crop).resize((n,n),Image.Resampling.LANCZOS)
                plate.paste(image,(x,y));d.text((x,y-27),label,font=font(17 if vertical else 20,True),fill="#e7bdc9" if i==0 else "#91d2f2")
                r=hist[i][f]
                metric=(f"RMS radius {r['rms_horizontal']:.3f}   |   Enstrophy {r['enstrophy']:.3f}" if case=='viscosity'
                        else f"Model time {r['t']:.2f}   |   Center height {r['centroid'][2]:+.2f}")
                d.text((x,y+n+8),metric,font=font(16 if vertical else 18),fill="#d3e3f4")
            if case=='schlieren':
                footer="False color: signed refractive-index-gradient proxy, not emitted light."
            elif case=='vortices':
                footer="Q > 0: rotation exceeds strain. Surface is a computed level set."
            else:
                footer="Dimensionless Boussinesq model • no physical calibration or entrainment claim."
            d.text((30,h-27),footer,font=font(13 if vertical else 16),fill="#869bb2")
            p.stdin.write(plate.tobytes())
        p.stdin.close()
        if p.wait():raise RuntimeError(target)
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("case",choices=CASES);p.add_argument("out",type=Path);a=p.parse_args()
    a.out.mkdir(exist_ok=True,parents=True)
    for vert in (False,True):compose(a.case,vert,a.out)
