import {model} from './rheology.mjs';
const specs=[{name:'Newtonian',Y:0,y:1.6},{name:'Bingham',Y:2.2,y:-1.6}];
const t=2.4,N=48,M=128,width=.16, meshes=[];
for(const s of specs){
 const m=model({radius:1,gradient:4,consistency:1,index:1,yieldStress:s.Y});
 // Closed material-coordinate slab. Each cap is advected by x += v(r)t.
 for(const x0 of [-3.7,-1.55]){
  const positions=[],faces=[];
  for(const side of [-1,1]){
   positions.push([m.advect(x0+side*width,0,t),s.y,0]);
   for(let i=1;i<=N;i++){const r=i/N;for(let j=0;j<M;j++){
    let a=j*2*Math.PI/M;positions.push([m.advect(x0+side*width,r,t),s.y+r*Math.cos(a),r*Math.sin(a)]);
   }}
  }
  const count=1+N*M, idx=(i,j,side)=>side*count+1+(i-1)*M+(j%M+M)%M;
  for(let k=0;k<2;k++){
   const add=(...f)=>faces.push(k?f:[...f].reverse());
   for(let j=0;j<M;j++)add(k*count,idx(1,j,k),idx(1,j+1,k));
   for(let i=1;i<N;i++)for(let j=0;j<M;j++){
    let a=idx(i,j,k),b=idx(i+1,j,k),c=idx(i+1,j+1,k),d=idx(i,j+1,k);add(a,b,c);add(a,c,d);
   }
  }
  for(let j=0;j<M;j++){let a=idx(N,j,0),b=idx(N,j+1,0),c=idx(N,j+1,1),d=idx(N,j,1);faces.push([a,b,c],[a,c,d]);}
  meshes.push({name:s.name+' dye '+x0,positions,faces,expectedVolume:Math.PI*2*width});
 }
}
console.log(JSON.stringify({t,meshes}));
