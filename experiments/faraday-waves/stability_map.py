"""Vectorized Floquet tongue scan of the selected ideal modal oscillator."""
from __future__ import annotations
import sys,math,json
import numpy as np
from pathlib import Path
from faraday import defaults,ModalSystem
from PIL import Image,ImageDraw,ImageFont

def scan(system,index,ratios,accelerations,steps=256):
    # Columns of the monodromy for each frequency/acceleration point.
    w=float(system.omega[index]);gamma=float(system.gamma[index]);k=float(system.k[index]*system.kh[index])
    drives=2*w*np.asarray(ratios)[:,None]
    T=2*np.pi/drives
    acc=np.asarray(accelerations)[None,:]
    n,m=len(ratios),len(accelerations)
    y=np.broadcast_to(np.eye(2),(n,m,2,2)).copy()
    h=1/steps
    def rhs(u,M):
        a=M[:,:,0,:];b=M[:,:,1,:]
        omega2=w*w+acc*k*math.cos(2*math.pi*u)
        return np.stack((T[...,None]*w*b,T[...,None]*(-omega2[...,None]/w*a-2*gamma*b)),axis=2)
    for i in range(steps):
        u=i*h;f=rhs(u,y);g=rhs(u+h/2,y+h*f/2);j=rhs(u+h/2,y+h*g/2);z=rhs(u+h,y+h*j)
        y+=h*(f+2*g+2*j+z)/6
    radius=np.max(abs(np.linalg.eigvals(y)),axis=-1)
    return np.log(radius)/T

def make(out):
    t,s,i=defaults()
    ratios=np.linspace(.94,1.06,81);acc=np.linspace(0,4.5,91)
    z=scan(s,i,ratios,acc);coarse=scan(s,i,ratios,acc,128)
    oracle=[]
    for r,a in [(0,0),(20,40),(40,27),(40,68),(60,82),(80,90),(27,70),(55,30)]:
        m=ModalSystem(t,[s.modes[i]],2*s.omega[i]*ratios[r])
        v=float(m.growth(acc[a],256)[0]);oracle.append(abs(v-z[r,a]))
    err=float(max(oracle));refinement=float(np.max(abs(z-coarse)))
    if err>1e-9 or refinement>1e-4:raise RuntimeError('stability scan failed')
    th=s.threshold(i,5.);lo=.68*th;hi=2.5*th
    # Store all evaluated cells; no interpolated contour called a measurement.
    result=dict(ratio=ratios.tolist(),acc_m_s2=acc.tolist(),growth_s_inv=z.tolist(),oracle_max_abs_error_s_inv=err,refinement_max_abs_error_s_inv=refinement,points=int(z.size),negative_stable_points=int((z<0).sum()),positive_unstable_points=int((z>0).sum()),selected_threshold=th)
    (out/'stability.json').write_text(json.dumps(result,separators=(',',':')))
    W,H=1200,720;im=Image.new('RGB',(W,H),'#0c1522');d=ImageDraw.Draw(im)
    def font(n,b=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
    def txt(pos,s,n,c='#dbe8f3',b=False):d.text(pos,s,font=font(n,b),fill=c)
    txt((40,32),'FARADAY INSTABILITY / FLOQUET MAP',33,'#e5f2fb',True)
    txt((40,80),'Selected mode (5,6) · growth exponent (s⁻¹) · reduced linear model',23)
    x0,y0,x1,y1=96,148,1116,615
    # nearest grid cells keep evaluated samples explicit; saturated scale ±2.5/s.
    lower=np.array([27,67,115]);mid=np.array([20,29,43]);upper=np.array([239,173,98])
    z2=z.T[::-1];a=np.clip(z2/2.5,-1,1);rgb=mid+(np.where(a[...,None]>=0,upper,lower)-mid)*abs(a[...,None])
    heat=Image.fromarray(rgb.astype(np.uint8)).resize((x1-x0,y1-y0),Image.Resampling.NEAREST);im.paste(heat,(x0,y0))
    d.rectangle((x0,y0,x1,y1),outline='#a1b3c4',width=2)
    to_x=lambda r:x0+(x1-x0)*(r-ratios[0])/(ratios[-1]-ratios[0])
    to_y=lambda a:y1-(y1-y0)*(a-acc[0])/(acc[-1]-acc[0])
    # Compute crossing by local interpolation only, label as guide.
    contour=[]
    for ii in range(len(ratios)):
        k=np.flatnonzero(z[ii]>=0)
        if len(k) and k[0]>0:
            j=int(k[0]);v=acc[j-1]+(acc[j]-acc[j-1])*(-z[ii,j-1])/(z[ii,j]-z[ii,j-1]);contour.append((to_x(ratios[ii]),to_y(v)))
    if len(contour)>1:d.line(contour,fill='#f6f4dc',width=3)
    for r in (.94,.97,1,1.03,1.06):
        x=to_x(r);d.line((x,y1,x,y1+5),fill='#dbe8f3');txt((x-23,y1+9),f'{r:.2f}',18)
    for a in (0,1,2,3,4):
        y=to_y(a);txt((40,y-11),f'{a:.0f}',18);d.line((x0-6,y,x0,y),fill='#dbe8f3')
    txt((x0,y0-34),'Drive acceleration m/s²',20)
    txt((405,y1+43),'Drive frequency / twice natural frequency',20)
    for a,c,l in [(lo,'#7ac4ff','0.68× threshold'),(hi,'#ffd18c','2.5× threshold')]:
        x,y=to_x(1),to_y(a);d.ellipse((x-8,y-8,x+8,y+8),fill=c,outline='white',width=2);txt((x+14,y-13),l,20,c,True)
    txt((40,690),'Blue: decay      Gold: growth      White: interpolated zero-growth boundary',18)
    im.save(out/'Stability-map.png')
    print('Floquet scan',result['points'],err,refinement,result['positive_unstable_points'])
if __name__=='__main__':make(Path(sys.argv[1]))
