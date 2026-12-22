"""Compose independently framed H/V engineering clips from saved PDE states.

No interpolated temporal frames. A disclosed one-second final hold is added
to permit inspection. All field palettes/volumetric transfer are diagnostic.
"""
from __future__ import annotations
import argparse,csv,functools,hashlib,json,math,subprocess,time
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import map_coordinates
from analysis import state,parameters

FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FPS=24
HOLD=24
GOLD=(247,195,111);ICE=(140,212,238)
BG=(8,14,23);FG=(230,240,247);MUTED=(148,178,195)


def srgb(x):
    x=np.maximum(0,np.minimum(1,x));return np.where(x<.0031308,12.92*x,1.055*x**(1/2.4)-.055)


@functools.lru_cache(maxsize=14)
def slice_image(root:str,name:str,k:int,z_fraction:float=.5,size=600):
    par=parameters(Path(root)/name)
    a=state(Path(root)/name,k);nz,n,_=a.shape[1:]
    z=min(nz-1,int(nz*z_fraction));u,v=a[:,z]
    coord=(np.arange(size)+.5)*n/size-.5
    Y,X=np.meshgrid(coord,coord,indexing="ij")
    u=map_coordinates(u,np.stack((Y,X)),order=1,mode="nearest")
    v=map_coordinates(v,np.stack((Y,X)),order=1,mode="nearest")
    # Fixed contrast; actual variables, not literal dye or photon yield.
    warm=np.array([.91,.48,.14]);cold=np.array([.025,.20,.64])
    base=np.array([.004,.009,.017])
    r=np.zeros_like(u) if par["mode"] in ("diffusion","broken-diffusion") else np.maximum(0,u*(1-u)*(u-(v+par["b"])/par["a"])/par["epsilon"])
    rgb=base+warm[None,None]*u[...,None]**1.25+cold[None,None]*np.maximum(v[...,None],0)**.8+np.array([.08,.19,.28])*r[...,None]*.055
    return Image.fromarray(np.uint8(np.rint(srgb(1-np.exp(-1.25*rgb))*255)))


def outer_radius(u,angles=360):
    n=u.shape[0];th=np.arange(angles)*math.tau/angles;r=np.linspace(0,19,761)
    R,A=np.meshgrid(r,th);c=(n-1)/2
    q=map_coordinates(u,np.stack((c+R*np.sin(A)*n/40,c+R*np.cos(A)*n/40)),order=1,mode="nearest")
    mask=q>.5
    if not np.all(mask.any(axis=1)) or np.any(mask[:,-1]):
        raise RuntimeError("missing/open radial contour")
    hi=(mask*np.arange(len(r))[None,:]).max(axis=1);nxt=hi+1
    v0=q[np.arange(angles),hi];v1=q[np.arange(angles),nxt]
    return r[hi]+(r[nxt]-r[hi])*(v0-.5)/np.maximum(v0-v1,1e-9)


@functools.lru_cache(maxsize=128)
def radial(root,name,k):
    u=state(Path(root)/name,k)[0,0]
    return outer_radius(u)


@functools.lru_cache(maxsize=32)
def stored_stats(root,name):
    with (Path(root)/name/"stats.csv").open() as f:
        return list(csv.DictReader(f))


def stats(root,name,k):
    return float(stored_stats(str(root),name)[k]["active_fraction"])


def font(n,b=False):
    return ImageFont.truetype(BOLD if b else FONT,n)


def put(im,source,xy,size):
    im.paste(source.resize((size,size),Image.Resampling.LANCZOS),xy)
    return [xy[0],xy[1],xy[0]+size,xy[1]+size]


def draw_plot(draw,x,y,w,h,curve,accent):
    # Display residual versus angle, same fixed y range. Never exaggerate
    # the actual field image; reference is mean outer radius for each solver.
    draw.rounded_rectangle((x,y,x+w,y+h),radius=5,fill=(14,25,37),outline=(43,66,84))
    values=curve-curve.mean();limit=.28
    mid=y+h/2;draw.line((x+5,mid,x+w-5,mid),fill=(66,91,111),width=1)
    pts=[(x+5+(w-10)*i/(len(values)-1),mid-np.clip(v/limit,-1,1)*(h/2-4)) for i,v in enumerate(values)]
    draw.line(pts,fill=accent,width=2)
    return float(np.std(curve))


def compose_frame(root:Path,mode:str,aspect:str,k:int):
    portrait=aspect=="vertical"
    W,H=(720,1280) if portrait else (1280,720)
    im=Image.new("RGB",(W,H),BG);d=ImageDraw.Draw(im)
    pad=38 if portrait else 55
    def text(x,y,s,n=22,fill=FG,b=False,anchor="la"):
        d.text((x,y),s,font=font(n,b),fill=fill,anchor=anchor)
    if mode=="spiral":
        names=("planar","diffusion-match")
        heading="A broken front becomes a spiral"
        desc="Same initial front · reaction + diffusion versus diffusion alone"
        subs=("Excitable medium","Diffusion-only control")
        cols=(GOLD,ICE)
        maxk=90;dt=.2
    elif mode=="scroll":
        names=("scroll","twist2")
        heading="Twist changes the fate of a wave"
        desc="Same equations · different initial winding through depth"
        subs=("One initial turn","Two initial turns")
        cols=(GOLD,ICE);maxk=145;dt=.2
    elif mode=="disk":
        names=("disk7-64","disk19-64")
        heading="Reduce grid-direction bias"
        desc="Same 64² grid · axial vs axial + diagonal neighbours"
        subs=("Axial stencil","Isotropic stencil")
        cols=(GOLD,ICE);maxk=40;dt=.05
    elif mode=="mesh":
        heading="Inside a rotating excitation wave"
        desc="Surface at excitation = 0.5 · colour indicates recovery"
        maxk=90;dt=.2
    else:raise ValueError(mode)
    k=min(k,maxk);t=k*dt
    scroll_early=mode=="scroll" and k<81
    scroll_index=k if scroll_early else k-81+26
    if mode=="scroll":
        which="early-scroll" if scroll_early else "scroll"
        t=float(stored_stats(str(root),which)[scroll_index]["time"])
    text(pad,22 if not portrait else 32,"MATTER ENGINE   /   NUMERICAL WITNESS",15,MUTED,True)
    text(pad,49 if not portrait else 65,heading,30 if portrait else 38,b=True)
    if portrait:
        # Separate short lines ensure no crop or overflow.
        lines={"spiral":("Same initial front","Reaction + diffusion vs diffusion only"),
               "scroll":("Same equations","Different initial winding through depth"),
               "disk":("Same 64² grid","Axial versus diagonal-aware stencil"),
               "mesh":("Surface at excitation = 0.5","Colour indicates recovery")}[mode]
        text(pad,112,lines[0],18,MUTED);text(pad,139,lines[1],18,MUTED)
    else:text(pad,100,desc,18,MUTED)
    rects=[]
    if mode=="mesh":
        size=600 if not portrait else 610
        if portrait:
            xy=(55,176);rects.append(put(im,Image.open(root/"render-scroll"/f"frame-{k:04d}.png").convert("RGB"),xy,size))
            d=ImageDraw.Draw(im);text(55,792,"TWO SLICES THROUGH DEPTH",17,MUTED,True)
            for j,z in enumerate((.25,.75)):
                sz=275;x=55+j*335;y=826
                rects.append(put(im,slice_image(str(root),"scroll",k,z), (x,y),sz))
                d=ImageDraw.Draw(im);text(x,1110,f"z = {int(z*100)}% depth",16,ICE)
        else:
            xy=(35,132);size=548;rects.append(put(im,Image.open(root/"render-scroll"/f"frame-{k:04d}.png").convert("RGB"),xy,size))
            d=ImageDraw.Draw(im);text(650,135,"SECTIONS THROUGH DEPTH",17,MUTED,True)
            for j,z in enumerate((.25,.75)):
                sz=245;x=700+j*275;y=206
                rects.append(put(im,slice_image(str(root),"scroll",k,z),(x,y),sz))
                d=ImageDraw.Draw(im);text(x,461,f"z = {int(z*100)}%",17,ICE)
            text(650,525,"Gold / blue surface encodes the",20,FG)
            text(650,553,"recovery variable at the front.",20,FG)
            text(650,601,"Open seams at domain boundaries.",17,MUTED)
        d=ImageDraw.Draw(im)
    else:
        if portrait:
            size=400 if mode=="disk" else 410
            coords=[((W-size)//2,205 if mode=="disk" else 212),((W-size)//2,727 if mode=="disk" else 709)]
            labels=[171,693 if mode=="disk" else 675]
        else:
            size=445 if mode=="disk" else 480
            coords=[(100,158),(680,158)];labels=[131,131]
        for j,name in enumerate(names):
            x,y=coords[j]
            text(x,labels[j],subs[j],22,cols[j],True)
            if mode=="scroll":
                volume_name=("volume-early-" if scroll_early else "volume-")+name
                source=Image.open(root/volume_name/f"volume-{scroll_index:04d}.ppm").convert("RGB")
            else:source=slice_image(str(root),name,k)
            if mode=="disk":source=source.crop((120,120,480,480)) # same 24-unit field of view
            rects.append(put(im,source,(x,y),size))
            d=ImageDraw.Draw(im)
            if mode=="disk":
                curve=radial(str(root),name,k)
                if portrait:
                    py=y+size+5;ph=38
                else:
                    py=y+size+5;ph=42
                sigma=draw_plot(d,x,py,size,ph,curve,cols[j])
                text(x,py+ph+5,f"Radius deviation σ = {sigma:.3f}",17,FG)
            else:
                actual_name=("early-"+name if scroll_early else name) if mode=="scroll" else name
                actual_k=scroll_index if mode=="scroll" else k
                active=stats(root,actual_name,actual_k)
                extinct=mode=="scroll" and float(stored_stats(str(root),actual_name)[actual_k]["u_max"])<.05
                text(x,y+size+9,"Activation extinguished" if extinct else f"u > 0.5 fraction  {100*active:5.1f}%",17,FG)
    d=ImageDraw.Draw(im)
    if portrait:
        if mode=="mesh":
            text(pad,1164,"Open seams: sampling domain boundaries.",15,MUTED)
        elif mode=="scroll":
            text(pad,1204,"Light = activation rate · early time slowed.",15,MUTED)
        elif mode=="spiral":
            text(pad,1204,"Gold = excitation · blue = recovery.",15,MUTED)
        else:
            text(pad,1240,"Residual plot ±0.28 units · same scale.",14,MUTED)
        ty=H-24
    else:
        if mode=="disk":text(pad,683,"Residual plot ±0.28 model units, fixed scale. Same 24-unit view; no shape exaggeration.",15,MUTED)
        elif mode=="mesh":text(pad,692,"Sculpture = computed isosurface, not a solid sheet.",15,MUTED)
        elif mode=="scroll":text(pad,688,"Modelled activation light · extra early samples show extinction; time accelerates.",15,MUTED)
        else:text(pad,688,"Gold = excitation · blue = recovery; schematic colour.",15,MUTED)
        ty=H-33
    if portrait and mode=="disk":
        # avoid overlap with long residual label; time shown at top right
        text(W-pad,32,f"t = {t:.2f}",15,MUTED,anchor="ra")
    else:text(W-pad,ty,f"t = {t:.2f}",16,ICE,anchor="ra")
    return im,rects


def render(root,output,mode,aspect):
    W,H=(720,1280) if aspect=="vertical" else (1280,720)
    count=41 if mode=="disk" else 146 if mode=="scroll" else 91
    records=[];path=output/f"{mode}-{aspect}.mp4"
    with subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pixel_format","rgb24","-video_size",f"{W}x{H}","-framerate",str(FPS),"-i","-","-an","-c:v","libx264","-crf","15","-pix_fmt","yuv420p","-threads","3","-movflags","+faststart",str(path)],stdin=subprocess.PIPE) as proc:
        for k in range(count):
            im,rects=compose_frame(root,mode,aspect,k)
            data=np.asarray(im)
            # Check direct encoded picture against small sampled source
            # patches in each panel, uniformly spaced, not captions.
            checks=[]
            for x0,y0,x1,y1 in rects:
                x=np.arange(x0+5,x1-5,19);y=np.arange(y0+5,y1-5,19)
                xx,yy=np.meshgrid(x,y)
                checks.append((xx,yy,data[yy,xx].copy()))
            records.append(checks)
            proc.stdin.write(im.tobytes())
        for _ in range(HOLD):proc.stdin.write(im.tobytes())
        proc.stdin.close()
        if proc.wait():raise RuntimeError("encode failed")
    sizes=W*H*3;metrics=[];prev=None;deltas=[];hashes=set();sheets=[]
    samples=set((0,count//6,count//3,count//2,2*count//3,count-1,count+HOLD-1))
    with subprocess.Popen(["ffmpeg","-v","error","-i",str(path),"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE) as proc:
        for k in range(count+HOLD):
            b=proc.stdout.read(sizes)
            if len(b)!=sizes:raise RuntimeError("short decode")
            data=np.frombuffer(b,np.uint8).reshape(H,W,3);expected=records[min(k,count-1)]
            errors=[float(np.mean(np.abs(data[yy,xx].astype(float)-ref.astype(float)))) for xx,yy,ref in expected]
            metrics.append(max(errors))
            # Native picture difference excludes all changing labels.
            sample=np.concatenate([data[yy,xx].ravel() for xx,yy,ref in expected])
            if k<count:
                hashes.add(hashlib.sha256(sample.tobytes()).hexdigest())
                if prev is not None:deltas.append(float(np.mean(np.abs(sample.astype(float)-prev.astype(float)))))
                prev=sample.copy()
            if k in samples:sheets.append(Image.fromarray(data.copy()))
        if proc.stdout.read(1) or proc.wait():raise RuntimeError("extra frames or failed decode")
    probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries","frame=best_effort_timestamp_time","-of","json",str(path)]))
    pts=[float(x["best_effort_timestamp_time"]) for x in probe["frames"]]
    assert len(pts)==count+HOLD and max(abs(t-i/FPS) for i,t in enumerate(pts))<.000002
    assert len(hashes)>=count*.90,(mode,aspect,len(hashes),count)
    assert max(metrics)<7,(mode,aspect,max(metrics))
    w=320 if aspect=="wide" else 180;h=round(w*H/W)
    cols=2 if aspect=="wide" else 4
    sheet=Image.new("RGB",(w*cols,h*math.ceil(len(sheets)/cols)),BG)
    for i,img in enumerate(sheets):sheet.paste(img.resize((w,h),Image.Resampling.LANCZOS),((i%cols)*w,(i//cols)*h))
    sheet.save(path.with_suffix(".jpg"),quality=94)
    return dict(native_frames=count,hold_frames=HOLD,decoded_frames=len(pts),distinct_native_picture_samples=len(hashes),
                max_decoded_panel_mae=max(metrics),mean_adjacent_sample_mae=float(np.mean(deltas)),resolution=[W,H])


def main():
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("out",type=Path)
    p.add_argument("--mode",choices=("spiral","scroll","disk","mesh","all"),default="all");p.add_argument("--preview",action="store_true")
    args=p.parse_args();args.out.mkdir(parents=True,exist_ok=True)
    modes=("spiral","scroll","disk","mesh") if args.mode=="all" else (args.mode,)
    results={}
    for mode in modes:
        for aspect in ("wide","vertical"):
            if args.preview:
                compose_frame(args.root,mode,aspect,40 if mode=="disk" else 131 if mode=="scroll" else 75)[0].save(args.out/f"{mode}-{aspect}.png")
            else:
                results[f"{mode}-{aspect}"]=render(args.root,args.out,mode,aspect)
                print(mode,aspect,results[f"{mode}-{aspect}"],flush=True)
    if not args.preview:(args.out/f"motion-{args.mode}.json").write_text(json.dumps(results,indent=2)+"\n")


if __name__=="__main__":main()
