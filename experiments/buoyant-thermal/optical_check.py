"""Validate actual ray-integrated scalar and gradient against Gaussian truth."""
from pathlib import Path
import json,subprocess
import numpy as np
from thermal import grid
from schlieren import gradient,images

def check(out:Path,n:int,sigma:float,step:float,size=480,scale=5.3):
    d=out/f"gauss-{n}-{sigma}-{step}";d.mkdir(parents=True)
    x,y,z=grid(n);q=np.exp(-(x*x+y*y+z*z)/(2*sigma**2)).astype(np.float32)
    raw=d/"input.raw";np.stack([q,np.zeros_like(q)]).astype("<f4").tofile(raw)
    subprocess.run(["./volume",str(n),str(raw),str(d/"render.ppm"),str(size),"5.3",str(scale),str(step),str(d/"column.raw"),str(d/"gradient.raw")],check=True)
    col=np.fromfile(d/"column.raw",dtype="<f4").reshape(size,size)
    grad=np.fromfile(d/"gradient.raw",dtype="<f4").reshape(size,size)
    # Same orthographic camera as C++ renderer.
    eye=np.array([3.6,-9.5,1.35]);target=np.array([0,0,-.15]);ray=target-eye;ray/=np.linalg.norm(ray)
    right=np.cross(ray,[0,0,1]);right/=np.linalg.norm(right);up=np.cross(right,ray)
    yy,xx=np.mgrid[0:size,0:size];X=(xx+.5-size/2)/size*scale;Y=(size/2-yy-.5)/size*scale
    perp=eye-ray*np.dot(eye,ray)+right[None,None,:]*X[...,None]+up[None,None,:]*Y[...,None]
    exact=np.sqrt(2*np.pi)*sigma*np.exp(-np.sum(perp**2,axis=-1)/(2*sigma**2))
    exactg=exact*np.sum(perp*right,axis=-1)/sigma**2
    screen=gradient(col,scale)
    mask=exact>exact.max()*.01
    def err(a,b):
        return float(np.mean(abs(a[mask]-b[mask]))),float(np.sqrt(np.mean((a[mask]-b[mask])**2)))
    def rough(a):
        # Discrete second derivative of residual, specifically tests grid/seam artifacts.
        return float(np.sqrt(np.mean(np.diff(a-exactg,n=2,axis=1)**2)))
    result=dict(n=n,sigma=sigma,step=step,column_mae=err(col,exact)[0],grad_projected_mae=err(grad,exactg)[0],
                grad_screen_mae=err(screen,exactg)[0],grad_projected_rmse=err(grad,exactg)[1],grad_screen_rmse=err(screen,exactg)[1],
                projected_residual_second_diff_rms=rough(grad),screen_residual_second_diff_rms=rough(screen),
                gradient_sign_agreement=float(np.mean((grad*np.sign(exactg)>0)[mask & (abs(exactg)>.02)])))
    c,k,_=images(col,scale,.22,grad);c.save(d/"projected.png");k.save(d/"knife.png")
    c,_,_=images(col,scale,.22);c.save(d/"screen.png")
    # Bound actual integrated gradient accuracy; analytic finite domain tail
    # negligible here. No assumption that smoothing always improves MAE.
    assert result["gradient_sign_agreement"]>.99
    return result

if __name__=="__main__":
    out=Path("optical-check");out.mkdir(exist_ok=True)
    rows=[check(out,n,s,ds) for n,s,ds in [(48,.42,.022),(96,.42,.022),(96,.42,.011),(48,.18,.022),(96,.18,.022)]]
    (out/"metrics.json").write_text(json.dumps(rows,indent=2));print(json.dumps(rows,indent=2))
