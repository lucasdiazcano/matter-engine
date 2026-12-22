"""Discontinuous barycentric dual-cell reconstruction.
No element deletion: every reference triangle contributes its three cells.
Intact interfaces share exact endpoints; broken interfaces expose walls.
This is a visualization of the lattice, not a continuum fracture surface.
"""
import numpy as np

class Reconstructor:
    def __init__(self,rest,edges,tri):
        self.rest=np.asarray(rest);self.edges=np.asarray(edges);self.tri=np.asarray(tri)
        self.n=len(rest);self.i,self.j=edges.T
        self.v=rest[self.j]-rest[self.i]
        # oriented triangles, independent of input parity
        r=rest[self.tri]; signed=((r[:,1,0]-r[:,0,0])*(r[:,2,1]-r[:,0,1])-(r[:,1,1]-r[:,0,1])*(r[:,2,0]-r[:,0,0]))
        self.tri=np.where((signed<0)[:,None],self.tri[:,[0,2,1]],self.tri)
        t=self.tri
        self.cent=rest[t].mean(1)
        key=lambda a,b:np.minimum(a,b)*self.n+np.maximum(a,b)
        ekeys=key(self.i,self.j);order=np.argsort(ekeys)
        keys=key(t,np.roll(t,-1,axis=1))
        self.te=order[np.searchsorted(ekeys[order],keys)]
        assert np.array_equal(ekeys[self.te],keys)
        self.boundary=np.bincount(self.te.ravel(),minlength=len(edges))==1
    def gradients(self,p,alive):
        # Affine fit to surviving local neighbor vectors, with identity prior
        dr=p[self.j]-p[self.i]-self.v
        def accumulate(val):
            return np.bincount(self.i,weights=val*alive,minlength=self.n)+np.bincount(self.j,weights=val*alive,minlength=self.n)
        G=np.zeros((self.n,2,2));B=np.zeros_like(G)
        for a in range(2):
            for b in range(2):
                G[:,a,b]=accumulate(self.v[:,a]*self.v[:,b])
                B[:,a,b]=accumulate(dr[:,a]*self.v[:,b])
        G+=np.eye(2)*1e-5
        return np.eye(2)+B@np.linalg.inv(G)
    def cells(self,p,alive):
        t=self.tri; q=p[t]; r=self.rest[t]; F=self.gradients(p,alive)[t]
        edge_live=alive[self.te]
        # edge mids relative to each owner's local affine fit
        pred_next=q+np.einsum('tfij,tfj->tfi',F,(np.roll(r,-1,axis=1)-r)*.5)
        pred_prev=q+np.einsum('tfij,tfj->tfi',F,(np.roll(r,1,axis=1)-r)*.5)
        mid_next=np.where(edge_live[:,:,None],(q+np.roll(q,-1,axis=1))*.5,pred_next)
        mid_prev=np.where(np.roll(edge_live,1,axis=1)[:,:,None],(q+np.roll(q,1,axis=1))*.5,pred_prev)
        cp=q+np.einsum('tfij,tfj->tfi',F,self.cent[:,None,:]-r)
        # connected component within a triangle; >=2 intact edges connects all.
        num=edge_live.sum(1)
        cen=np.where((num>=2)[:,None,None],q.mean(1)[:,None,:],cp)
        for k in range(3):
            a=np.where((num==1)&edge_live[:,k])[0]
            cen[a,k]=cen[a,(k+1)%3]=(cp[a,k]+cp[a,(k+1)%3])*.5
        # polygons CCW: corner, next midpoint, component centroid, prev midpoint
        return np.stack([q,mid_next,cen,mid_prev],axis=2)
    def cell_field(self,field,alive):
        q=field[self.tri]; live=alive[self.te]; num=live.sum(1)
        nxt=np.where(live[:,:,None],(q+np.roll(q,-1,axis=1))*.5,q)
        prv=np.where(np.roll(live,1,axis=1)[:,:,None],(q+np.roll(q,1,axis=1))*.5,q)
        c=np.where((num>=2)[:,None,None],q.mean(1)[:,None,:],q)
        for k in range(3):
            idx=np.where((num==1)&live[:,k])[0]
            c[idx,k]=c[idx,(k+1)%3]=(q[idx,k]+q[idx,(k+1)%3])*.5
        return np.stack([q,nxt,c,prv],axis=2)
    @staticmethod
    def triangulate(flat):
        def signed(a,b,c):
            e=flat[:,b]-flat[:,a];f=flat[:,c]-flat[:,a]
            return (e[:,0]*f[:,1]-e[:,1]*f[:,0])*.5
        m02=np.minimum(signed(0,1,2),signed(0,2,3))
        m13=np.minimum(signed(0,1,3),signed(1,2,3))
        use13=m13>m02
        if np.any(np.maximum(m02,m13)<=0):
            raise ValueError("folded dual cell; not safe to visualize")
        a=np.where(use13[:,None],np.array([0,1,3]),np.array([0,1,2]))
        b=np.where(use13[:,None],np.array([1,2,3]),np.array([0,2,3]))
        return a,b,np.maximum(m02,m13)
    def surface(self,p,alive,thickness=.9,field=None):
        """Return unoriented surface triangles (positions xyz) and class ids.
        Classes: 0 polished face, 1 outer cut rim, 2 newly exposed fracture wall.
        """
        quads=self.cells(p,alive);flat=quads.reshape(-1,4,2)
        n=len(flat)
        top=np.concatenate([flat,np.full((n,4,1),thickness/2)],axis=2)
        bottom=top.copy();bottom[:,:,2]=-thickness/2
        a,b,_=self.triangulate(flat); index=np.arange(n)[:,None]
        parts=[top[index,a],top[index,b],bottom[index,a[:,::-1]],bottom[index,b[:,::-1]]]
        # Intact triangles require no dual subdivision. Split damaged triangles
        # only; the midpoint of a surviving edge lies exactly on that edge.
        damaged=~alive[self.te].all(1);sub=np.repeat(damaged,3)
        normal=p[self.tri[~damaged]]
        normal_top=np.concatenate([normal,np.full((*normal.shape[:2],1),thickness/2)],axis=2)
        normal_bottom=normal_top.copy();normal_bottom[:,:,2]=-thickness/2
        parts=[piece[sub] for piece in parts]+[normal_top,normal_bottom[:,::-1]]
        kinds=[np.zeros(len(piece),np.uint8) for piece in parts]
        if field is not None:
            data=self.cell_field(field,alive).reshape(n,4,-1)
            dparts=[data[index,a][sub],data[index,b][sub],data[index,a[:,::-1]][sub],data[index,b[:,::-1]][sub],field[self.tri[~damaged]],field[self.tri[~damaged]][:,::-1]]
        # outer wall: both owner's half segments on external triangle edges
        ext=self.boundary[self.te].ravel()
        # a broken interface extends from shared/split midpoint to centroid;
        # both sides are preserved (one per owner, opposite winding).
        broken=~alive[self.te].ravel()
        prevbroken=np.roll(~alive[self.te],1,axis=1).ravel()
        prevext=np.roll(self.boundary[self.te],1,axis=1).ravel()
        for mask,a,b,kind in [(ext,0,1,1),(prevext,3,0,1),(broken,1,2,2),(prevbroken,2,3,2)]:
            A=top[mask,a];B=top[mask,b];C=bottom[mask,b];D=bottom[mask,a]
            parts.extend([np.stack([A,C,B],axis=1),np.stack([A,D,C],axis=1)])
            kinds.extend([np.full(len(A),kind,np.uint8)]*2)
            if field is not None:
                da=data[mask,a];db=data[mask,b]
                dparts.extend([np.stack([da,db,db],axis=1),np.stack([da,da,db],axis=1)])
        result=(np.concatenate(parts).astype(np.float32), np.concatenate(kinds))
        if field is not None: return *result,np.concatenate(dparts).astype(np.float32)
        return result
