"""Render measured aggregate trajectories, not an inference about real sand."""
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from pathlib import Path
plt.rcParams.update({'font.size':12,'font.family':'DejaVu Sans','axes.spines.top':False,'axes.spines.right':False,'text.color':'#e6edf3','axes.labelcolor':'#d0dce4','xtick.color':'#c4d4df','ytick.color':'#c4d4df','axes.edgecolor':'#4a6071'})
fig,axs=plt.subplots(1,2,figsize=(13,4.7),facecolor='#0b141e')
for ax in axs:ax.set_facecolor('#132331');ax.grid(alpha=.22,color='#7d9aaa')
colors={'low':'#e3b477','high':'#80d8ed','high-halfdt':'#b2e9f3'}
for root,l in [('rough-sim','seed 42'),('rough-replicate','seed 43')]:
 for mode in ['low','high','high-halfdt']:
  a=np.genfromtxt(Path(root)/mode/'history.csv',delimiter=',',names=True)
  kw=dict(color=colors[mode],linewidth=2 if root=='rough-sim' else 1.2,alpha=.95 if root=='rough-sim' else .58,linestyle=':' if mode=='high-halfdt' else '-' if root=='rough-sim' else '--')
  label={'low':'μ = 0.10','high':'μ = 0.60','high-halfdt':'μ = 0.60 / half step'}[mode]
  axs[0].plot(a['time'],a['r95'],label=label if root=='rough-sim' else None,**kw)
  axs[1].plot(a['time'],a['h99'],**kw)
axs[0].set_title('Radius containing 95% of mobile grains');axs[1].set_title('99th percentile top height')
for ax in axs:ax.set_xlabel('Simulated seconds');ax.set_ylabel('Metres')
axs[0].legend(facecolor='#182c3e',edgecolor='#4a6071',labelcolor='#e6edf3',loc='lower right',fontsize=10)
fig.suptitle('Granular collapse on actual rough substrate • two seeds',fontsize=20,fontweight='bold',color='#e8f5ff')
fig.text(.5,.015,'Same initial state within each friction pair; dashed curves: independent seed; dotted: half time step.',ha='center',color='#a8becf',fontsize=10)
fig.tight_layout(rect=(0,.05,1,.93));fig.savefig('granular-trajectories.png',dpi=130,facecolor=fig.get_facecolor())
