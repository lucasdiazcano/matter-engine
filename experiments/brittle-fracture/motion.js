// BFM1 exact event clock plus quantized displacement. All mesh/stress calculations
// are reconstructed from the simulation, not painted texture or prerecorded video.
export async function loadMotion(url){
  const res=await fetch(url);if(!res.ok)throw Error('motion fetch');
  const b=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const h=new Uint32Array(b,0,6);const [magic,n,ne,nt,nf,scale]=h;
  if(magic!==0x314d4642||n<1||ne<1||nt<1||nf<1||n>65535||ne>65535||scale<1)throw Error('motion header');
  if(b.byteLength!==24+n*16+ne*4+nt*12+ne*4+nf*4+nf*n*4)throw Error('motion size');
  let off=24;
  const rest=new Float64Array(b,off,n*2);off+=n*16;
  const edge=new Uint16Array(b,off,ne*2);off+=ne*4;
  const tri=new Uint16Array(b,off,nt*3);off+=nt*6;
  const te=new Uint16Array(b,off,nt*3);off+=nt*6;
  const fail=new Int32Array(b,off,ne);off+=ne*4;
  const sample=new Int32Array(b,off,nf);off+=nf*4;
  const disp=new Int16Array(b,off,nf*n*2);
  const boundary=new Uint8Array(ne);for(const e of te){if(e>=ne)throw Error('tri-edge index');boundary[e]++;}
  if(edge.some(i=>i>=n)||tri.some(i=>i>=n)||boundary.some(v=>v===0||v>2))throw Error('bad topology');
  return {n,ne,nt,nf,scale,rest,edge,tri,te,fail,sample,disp,boundary,bytes:b.byteLength};
}
export function reconstruct(m,frame){
  const {n,ne,nt,nf,scale,rest,edge,tri,te,fail,sample,disp,boundary}=m;
  if(frame<0||frame>=nf)throw Error('frame');const step=sample[frame];
  const p=new Float64Array(n*2),live=new Uint8Array(ne),grad=new Float64Array(n*4),stress=new Float64Array(n*3),sm=new Float64Array(n*3),degree=new Uint8Array(n);
  // local least-squares normal matrix and cross covariance, +identity prior
  const G=new Float64Array(n*3),B=new Float64Array(n*4);
  for(let i=0;i<n*2;i++)p[i]=rest[i]+disp[frame*n*2+i]/scale;
  for(let e=0;e<ne;e++){
    if(fail[e]>=0&&fail[e]<=step)continue;live[e]=1;
    const a=edge[2*e],b=edge[2*e+1],x=rest[2*b]-rest[2*a],y=rest[2*b+1]-rest[2*a+1],dx=p[2*b]-p[2*a],dy=p[2*b+1]-p[2*a+1],ux=dx-x,uy=dy-y;
    const len=Math.hypot(dx,dy),k=.5*(len-1)/Math.max(len,1e-12)/(Math.sqrt(3)/2);
    for(const j of [a,b]){
      degree[j]++;G[3*j]+=x*x;G[3*j+1]+=x*y;G[3*j+2]+=y*y;
      B[4*j]+=ux*x;B[4*j+1]+=ux*y;B[4*j+2]+=uy*x;B[4*j+3]+=uy*y;
      stress[3*j]+=k*dx*dx;stress[3*j+1]+=k*dy*dy;stress[3*j+2]+=k*dx*dy;
    }
  }
  for(let j=0;j<n;j++){
    const a=G[3*j]+1e-5,b=G[3*j+1],c=G[3*j+2]+1e-5,det=a*c-b*b;
    grad[4*j]=1+(B[4*j]*c-B[4*j+1]*b)/det;
    grad[4*j+1]=(-B[4*j]*b+B[4*j+1]*a)/det;
    grad[4*j+2]=(B[4*j+2]*c-B[4*j+3]*b)/det;
    grad[4*j+3]=1+(-B[4*j+2]*b+B[4*j+3]*a)/det;
  }
  for(let e=0;e<ne;e++)if(live[e]){
    const a=edge[2*e],b=edge[2*e+1];for(let c=0;c<3;c++){sm[3*a+c]+=stress[3*b+c];sm[3*b+c]+=stress[3*a+c];}
  }
  for(let j=0;j<n;j++)for(let c=0;c<3;c++)stress[3*j+c]=.65*stress[3*j+c]+.35*(degree[j]?sm[3*j+c]/degree[j]:stress[3*j+c]);
  // All regular vertices shared by index. Only broken-triangle subcells and
  // exposed surface walls need extra vertices. Output is one indexed draw.
  const vertices=[],indices=[];const z=1.1;
  const vert=(v,height,kind)=>{let j=vertices.length/7;vertices.push(v[0],v[1],height,v[2],v[3],v[4],kind);return j;};
  const node=i=>[p[2*i],p[2*i+1],stress[3*i],stress[3*i+1],stress[3*i+2]];
  const vnodes=Array.from({length:n},(_,i)=>node(i));
  for(let i=0;i<n;i++)vert(vnodes[i],z,0);
  for(let i=0;i<n;i++)vert(vnodes[i],-z,0);
  const triOut=(a,b,c)=>indices.push(a,b,c);
  const wall=(a,b,kind)=>{const A=vert(a,z,kind),B=vert(b,z,kind),C=vert(b,-z,kind),D=vert(a,-z,kind);triOut(A,C,B);triOut(A,D,C);};
  const mid=(a,b)=>a.map((v,k)=>(v+b[k])*.5);
  const mean=arr=>arr[0].map((_,k)=>arr.reduce((s,e)=>s+e[k],0)/arr.length);
  const predict=(i,x,y)=>{const v=vnodes[i],dx=x-rest[2*i],dy=y-rest[2*i+1];return [v[0]+grad[4*i]*dx+grad[4*i+1]*dy,v[1]+grad[4*i+2]*dx+grad[4*i+3]*dy,v[2],v[3],v[4]];};
  const area=(v,a,b,c)=>(v[b][0]-v[a][0])*(v[c][1]-v[a][1])-(v[b][1]-v[a][1])*(v[c][0]-v[a][0]);
  let minArea=Infinity;
  for(let t=0;t<nt;t++){
    const ids=[tri[3*t],tri[3*t+1],tri[3*t+2]],es=[te[3*t],te[3*t+1],te[3*t+2]],alive=es.map(e=>live[e]),num=alive[0]+alive[1]+alive[2],q=ids.map(i=>vnodes[i]);
    if(num===3){
      triOut(ids[0],ids[1],ids[2]);triOut(ids[2]+n,ids[1]+n,ids[0]+n);
      for(let k=0;k<3;k++)if(boundary[es[k]]===1)wall(q[k],q[(k+1)%3],1);
      continue;
    }
    const rx=ids.reduce((s,i)=>s+rest[2*i],0)/3,ry=ids.reduce((s,i)=>s+rest[2*i+1],0)/3;
    const cp=ids.map(i=>predict(i,rx,ry));let cen;
    if(num>=2){const m=mean(q);cen=[m,m,m];}
    else{cen=cp.slice();for(let k=0;k<3;k++)if(alive[k]){const m=mid(cp[k],cp[(k+1)%3]);cen[k]=m;cen[(k+1)%3]=m;}}
    for(let k=0;k<3;k++){
      const next=(k+1)%3,prev=(k+2)%3,i=ids[k],j=ids[next],l=ids[prev];
      const a=alive[k]?mid(q[k],q[next]):predict(i,(rest[2*i]+rest[2*j])*.5,(rest[2*i+1]+rest[2*j+1])*.5);
      const b=alive[prev]?mid(q[k],q[prev]):predict(i,(rest[2*i]+rest[2*l])*.5,(rest[2*i+1]+rest[2*l+1])*.5);
      const v=[q[k],a,cen[k],b],d02=Math.min(area(v,0,1,2),area(v,0,2,3)),d13=Math.min(area(v,0,1,3),area(v,1,2,3));
      if(Math.max(d02,d13)<=0)throw Error('folded dual cell');
      minArea=Math.min(minArea,Math.max(d02,d13)*.5);
      const faces=d13>d02?[[0,1,3],[1,2,3]]:[[0,1,2],[0,2,3]];
      const top=v.map(x=>vert(x,z,0)),bottom=v.map(x=>vert(x,-z,0));
      for(const f of faces){triOut(top[f[0]],top[f[1]],top[f[2]]);triOut(bottom[f[2]],bottom[f[1]],bottom[f[0]]);}
      if(boundary[es[k]]===1)wall(v[0],v[1],1);
      if(boundary[es[prev]]===1)wall(v[3],v[0],1);
      if(!alive[k])wall(v[1],v[2],2);
      if(!alive[prev])wall(v[2],v[3],2);
    }
  }
  if(vertices.length/7>65535)throw Error('vertex budget');
  return {vertices:new Float32Array(vertices),indices:new Uint16Array(indices),n:vertices.length/7,key:'param-'+frame,raw:true,broken:fail.reduce((a,f)=>a+(f>0&&f<=step?1:0),0),minArea,step};
}
