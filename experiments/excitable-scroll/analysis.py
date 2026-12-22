"""Reproducible field checks for the dimensionless Barkley model."""
from __future__ import annotations
import argparse,json,math
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.signal import find_peaks


def parameters(path):
    return json.loads((Path(path)/"parameters.json").read_text())


def state(path,k):
    p=parameters(path)
    return np.memmap(Path(path)/f"state-{k:04d}.f32",dtype=np.float32,mode="r",
                     shape=(2,p["nz"],p["n"],p["n"]))


def winding(u,v,a=.55,b=.05):
    """Plaquette winding around the intersection u=.5,v=a/2-b.

    Positive/negative charge uses array x/y orientation (not camera view).
    No periodic wrap in x/y. Exact zero at a sample is exceptional and
    separately counted; no claim of precise subcell filament geometry.
    """
    phase=np.arctan2(v-(a*.5-b),u-.5)
    x=np.diff(phase,axis=-1); y=np.diff(phase,axis=-2)
    wrap=lambda z:(z+np.pi)%(2*np.pi)-np.pi
    s=wrap(x[...,:-1,:])+wrap(y[...,:,1:])-wrap(x[...,1:,:])-wrap(y[...,:,:-1])
    charge=np.rint(s/(2*np.pi)).astype(np.int8)
    return charge


def center_core(u,v):
    q=winding(u,v)
    coords=np.argwhere(q!=0)
    if not len(coords): return None
    center=(np.array(q.shape)-1)/2
    idx=coords[np.argmin(np.sum((coords-center)**2,axis=1))]
    return [float(idx[0]+.5),float(idx[1]+.5),int(q[tuple(idx)]),len(coords)]


def ring_harmonic(u,v,radius=7.0,length=40.0):
    """First angular Fourier harmonic on a fixed center ring.

    Winding of this harmonic along periodic z distinguishes a single
    twisted scroll from identical 2D slices; near-zero amplitude invalid.
    """
    nz,n,_=u.shape
    theta=np.arange(128)*math.tau/128
    r=radius*n/length
    x=(n-1)/2+r*np.cos(theta); y=(n-1)/2+r*np.sin(theta)
    z=np.arange(nz)[:,None]
    coords=np.broadcast_arrays(z,y[None,:],x[None,:])
    sampled=map_coordinates(u,np.array(coords),order=1,mode="nearest")
    harmonic=np.mean(sampled*np.exp(1j*theta),axis=1)
    magnitude=np.abs(harmonic)
    phase=np.angle(harmonic)
    if np.min(magnitude)<.005 or nz==1:
        return dict(min_amplitude=float(magnitude.min()),winding=None,phase_span_rad=float(np.ptp(np.unwrap(phase))))
    dif=(np.roll(phase,-1)-phase+math.pi)%(2*math.pi)-math.pi
    return dict(min_amplitude=float(magnitude.min()),winding=int(np.rint(dif.sum()/math.tau)),phase_span_rad=float(np.ptp(np.unwrap(phase))))


def survey(dir):
    p=parameters(dir); stats=[]; harmonic_series=[]
    probe_coords=((.5,.5),(.35,.6),(.5,.75),(.7,.5),(.35,.35),(.65,.65),(.25,.5))
    probes=[[] for _ in probe_coords]
    for k in range(p["snapshots"]):
        u,v=state(dir,k)
        q=winding(u,v,p["a"],p["b"])
        counts=np.sum(q!=0,axis=(-2,-1)); sums=q.sum(axis=(-2,-1))
        stats.append(dict(frame=k,time=k*p["duration"]/(p["snapshots"]-1),
            positive=int((q>0).sum()),negative=int((q<0).sum()),
            slices_single=int(np.sum(counts==1)),slices_nonempty=int(np.sum(counts>0)),
            slices_net_one=int(np.sum(np.abs(sums)==1)),center_core=center_core(u[p["nz"]//2],v[p["nz"]//2]),
            mean_u=float(u.mean(dtype=np.float64)),mean_v=float(v.mean(dtype=np.float64)),u_max=float(u.max()),active_fraction=float((u>.5).mean()),
            **ring_harmonic(u,v)))
        # sample a ring at a fixed plane location independent of moving core
        plane=u[p["nz"]//2];n=p["n"]
        for a,(yy,xx) in zip(probes,probe_coords):a.append(float(plane[min(n-1,int(n*yy)),min(n-1,int(n*xx))]))
        th=np.arange(128)*math.tau/128;radius=7*n/p["length"]
        pix=map_coordinates(plane,np.stack(((n-1)/2+radius*np.sin(th),(n-1)/2+radius*np.cos(th))),order=1)
        harmonic_series.append(complex(np.mean(pix*np.exp(1j*th))))
    valid=np.array([abs(x)>.02 for x in harmonic_series])
    t=np.array([x["time"] for x in stats])
    # Fit only after front is established (>=10 dimensionless time) and
    # amplitude passes gate. Fit unwrapped phase; report residual.
    angles=np.unwrap(np.angle(harmonic_series))
    sel=(t>=10)&valid
    fit=None
    if np.count_nonzero(sel)>=5:
        slope,offset=np.polyfit(t[sel],angles[sel],1)
        fit=dict(signed_turns_per_time=float(slope/math.tau),period=float(math.tau/abs(slope)) if abs(slope)>1e-6 else None,
                 rms_phase_residual=float(np.sqrt(np.mean((angles[sel]-(slope*t[sel]+offset))**2))),samples=int(sel.sum()),
                 amplitude_min=float(np.min(np.abs(np.array(harmonic_series)[sel]))))
    # The fixed-centre ring temporal phase can become ill-conditioned
    # as a spiral drifts or crosses the ring. Reject bad phase regression,
    # retain it explicitly as a failed estimator rather than claim its period.
    if fit is not None:
        fit["accepted"]=fit["rms_phase_residual"]<.35
    intervals=[];peak_data=[]
    gap=float(t[1]-t[0])
    if gap<=.25:
        for pos, values in zip(probe_coords,probes):
            peaks,_=find_peaks(values,height=.6,distance=max(1,round(2/gap)))
            times=t[peaks]
            late=times[times>=5]
            intervals.extend(float(x) for x in np.diff(late) if 3<x<8)
            peak_data.append(dict(position=pos,times=times.tolist()))
    rotation=dict(intervals=len(intervals),median_period=float(np.median(intervals)) if intervals else None,
                  range=[min(intervals),max(intervals)] if intervals else None,probe_peaks=peak_data)
    extinct=next((row["time"] for row in stats if row["u_max"]<.05 and all(s["u_max"]<.05 for s in stats[row["frame"]:])),None)
    return dict(parameters=p,states=stats,late_ring_rotation=fit,local_peak_intervals=rotation,extinction_time_observed=extinct)


def resample(field,n,nz):
    srcz,srcn,_=field.shape
    z=(np.arange(nz)+.5)*srcz/nz-.5
    y=(np.arange(n)+.5)*srcn/n-.5
    # z periodic, cell-centered; pad one periodic plane and x/y edge.
    pad=np.pad(field,((1,1),(0,0),(0,0)),mode="wrap")
    coords=np.meshgrid(z+1,y,y,indexing="ij")
    return map_coordinates(pad,np.array(coords),order=1,mode="nearest")


def compare(base,other):
    p,q=parameters(base),parameters(other)
    result=[]
    for k in range(q["snapshots"]):
        t=k*q["duration"]/(q["snapshots"]-1)
        k0=round(t/p["duration"]*(p["snapshots"]-1))
        if abs(k0*p["duration"]/(p["snapshots"]-1)-t)>1e-8:continue
        ref=state(base,k0);cand=state(other,k)
        u=resample(cand[0],p["n"],p["nz"]);v=resample(cand[1],p["n"],p["nz"])
        denom=float(np.mean(np.abs(ref[0])))
        l1=float(np.mean(np.abs(ref[0]-u)))
        row=dict(time=t,u_mae=l1,u_relative_l1=l1/max(denom,1e-12),v_mae=float(np.mean(np.abs(ref[1]-v))),active_delta=float((u>.5).mean()-(ref[0]>.5).mean()))
        if p["nz"]>1:
            # Separate phase-sensitive error from shape mismatch. Periodic
            # integer z translation maximizes correlation; no alignment is
            # applied to the actual simulation or raw-error result.
            A=np.fft.rfft(ref[0],axis=0);B=np.fft.rfft(u,axis=0)
            corr=np.fft.irfft(np.sum(A*np.conj(B),axis=(1,2)),n=p["nz"])
            shift=int(np.argmax(corr))
            if shift>p["nz"]//2:shift-=p["nz"]
            aligned=np.roll(u,shift,axis=0)
            row.update(phase_alignment_z_shift_cells=shift,aligned_u_relative_l1=float(np.mean(np.abs(ref[0]-aligned)))/max(denom,1e-12))
        result.append(row)
    return result


def main():
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("output",type=Path)
    args=p.parse_args();out={}
    for name in ("planar","planar-coarse","planar-fine","scroll","twist2","diffusion-match","reactioncontrol","coarsebase","coarse","fine","halfdt","twist2-fine","twist2-halfdt","fine144","iso96","iso144","iso-twist2"):
        if (args.root/name/"timing.json").exists():
            print(name,flush=True);out[name]=survey(args.root/name)
    out["comparison"]={}
    for name in ("coarsebase","coarse","fine","halfdt"):
        if name in out:out["comparison"][name]=compare(args.root/"scroll",args.root/name)
    for name in ("planar-coarse","planar-fine"):
        if name in out:out["comparison"][name]=compare(args.root/"planar",args.root/name)
    for name in ("twist2-fine","twist2-halfdt","iso-twist2"):
        if name in out:out["comparison"][name]=compare(args.root/"twist2",args.root/name)
    if "fine144" in out:out["comparison"]["fine144"]=compare(args.root/"scroll",args.root/"fine144")
    if "iso96" in out and "iso144" in out:out["comparison"]["iso96-vs-iso144"]=compare(args.root/"iso96",args.root/"iso144")
    if (args.root/"single/scroll/state-0090.f32").exists():
        out["single_vs_double"]={name:dict(final_u_mae=float(np.mean(np.abs(state(args.root/name,90)[0]-state(args.root/"single"/name,90)[0]))),final_u_relative_l1=float(np.mean(np.abs(state(args.root/name,90)[0]-state(args.root/"single"/name,90)[0])))/max(float(state(args.root/name,90)[0].mean()),1e-12)) for name in ("planar","scroll","twist2")}
    args.output.write_text(json.dumps(out,indent=2)+"\n")


if __name__=="__main__":main()
