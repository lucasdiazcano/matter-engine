// Exact sphere surfaces at native DEM states, direct-light GGX/Lambert,
// actual rough substrate spheres, scene-space area shadows. No full GI.
// Stable material coordinates rotate with each solved particle quaternion.
#include <algorithm>
#include <array>
#include <cmath>
#include <chrono>
#include <cstdint>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <vector>
#include <omp.h>
using std::vector;
constexpr float PI=3.14159265358979323846f;
struct V{float x=0,y=0,z=0;V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}V operator-()const{return{-x,-y,-z};}V operator*(float a)const{return{x*a,y*a,z*a};}V operator*(V a)const{return{x*a.x,y*a.y,z*a.z};}V operator/(float a)const{return *this*(1/a);}float operator[](int a)const{return a==0?x:a==1?y:z;}V&operator+=(V a){x+=a.x;y+=a.y;z+=a.z;return*this;}};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
float length(V a){return sqrtf(dot(a,a));}V norm(V a){float l=length(a);return l>1e-12?a/l:V{};}
V mn(V a,V b){return{std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)};}V mx(V a,V b){return{std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)};}
float clamp(float a,float l=0,float h=1){return std::min(h,std::max(l,a));}
float lerp(float a,float b,float t){return a+(b-a)*t;}
V lerp(V a,V b,float t){return a*(1-t)+b*t;}
uint32_t hash(uint32_t x){x^=x>>16;x*=0x7feb352d;x^=x>>15;x*=0x846ca68b;x^=x>>16;return x;}
float rand01(uint32_t x){return float(hash(x)&0xffffff)/16777216.f;}
struct Sphere{V p,v,w,q;float r,qw;int id;bool bed;};
struct Box{V lo{1e9,1e9,1e9},hi{-1e9,-1e9,-1e9};void add(V a){lo=mn(lo,a);hi=mx(hi,a);}void add(Sphere a){V d{a.r,a.r,a.r};add(a.p-d);add(a.p+d);}
bool hit(V o,V d,float lim)const{float a=0,b=lim;for(int k=0;k<3;k++){float v=d[k];if(std::abs(v)<1e-10){if(o[k]<lo[k]||o[k]>hi[k])return false;continue;}float x=(lo[k]-o[k])/v,y=(hi[k]-o[k])/v;if(x>y)std::swap(x,y);a=std::max(a,x);b=std::min(b,y);if(a>b)return false;}return true;}};
struct Node{Box box;int a=0,b=0,l=-1,r=-1;};
struct Hit{float t=1e9;int id=-1;};
struct BVH{
 vector<Sphere> s;vector<int>idx;vector<Node>nodes;
 int build(int a,int b){int id=nodes.size();nodes.emplace_back();Box g,c;for(int i=a;i<b;i++){g.add(s[idx[i]]);c.add(s[idx[i]].p);}nodes[id].box=g;
 if(b-a<=6){nodes[id].a=a;nodes[id].b=b;return id;}
 V r=c.hi-c.lo;int axis=r.x>r.y?(r.x>r.z?0:2):(r.y>r.z?1:2),m=(a+b)/2;std::nth_element(idx.begin()+a,idx.begin()+m,idx.begin()+b,[&](int x,int y){return s[x].p[axis]<s[y].p[axis];});
 int l=build(a,m),q=build(m,b);nodes[id].l=l;nodes[id].r=q;return id;}
 void init(){idx.resize(s.size());std::iota(idx.begin(),idx.end(),0);if(!s.empty())build(0,s.size());}
 Hit cast(V o,V d,float lim=1e9,bool any=false,int ignore=-1)const{
  Hit h{lim,-1};if(nodes.empty())return h;
  int st[128],sp=0;st[sp++]=0;
  while(sp){const auto&n=nodes[st[--sp]];if(!n.box.hit(o,d,h.t))continue;
   if(n.l>=0){st[sp++]=n.l;st[sp++]=n.r;continue;}
   for(int i=n.a;i<n.b;i++){int j=idx[i];if(j==ignore)continue;const auto&a=s[j];V v=o-a.p;float b=dot(v,d),c=dot(v,v)-a.r*a.r,det=b*b-c;if(det<0)continue;float u=-b-sqrtf(det);if(u<1e-5)u=-b+sqrtf(det);if(u>1e-5&&u<h.t){h={u,j};if(any)return h;}}
  }return h;
 }
};
struct Input{
 std::ifstream f;uint32_t n,frames,samples,fields;
 explicit Input(const char*p):f(p,std::ios::binary){uint32_t h[4];f.read((char*)h,sizeof(h));if(!f||h[0]>10000||h[1]>100||h[2]!=3||h[3]!=14||h[0]==0)throw std::runtime_error("DEM file header");
 n=h[0];frames=h[1];samples=h[2];fields=h[3];auto expected=16ull+uint64_t(n)*frames*samples*fields*4;
 f.seekg(0,std::ios::end);if(uint64_t(f.tellg())!=expected)throw std::runtime_error("DEM file size");}
 BVH read(int frame,int sub,bool rough){
  if(frame<0||frame>=int(frames)||sub<0||sub>=3)throw std::runtime_error("frame bounds");
  f.seekg(16ull+(uint64_t(frame)*3+sub)*n*fields*4);
  BVH b;b.s.reserve(n+(rough?10000:0));
  for(uint32_t i=0;i<n;i++){float a[14];f.read((char*)a,sizeof(a));if(!f||!(a[3]>0&&a[3]<.03)||!std::isfinite(a[0]+a[1]+a[2]))throw std::runtime_error("bad sphere");b.s.push_back({{a[0],a[1],a[2]},{a[4],a[5],a[6]},{a[7],a[8],a[9]},{a[11],a[12],a[13]},a[3],a[10],int(i),false});}
  // Same exact bed geometry and coordinates as dem.cpp (plane clips lower
  // hemisphere). Only the rendering view's finite surrounding bed is stored.
  if(rough)for(int y=-100;y<=100;y++)for(int x=-100;x<=100;x++){
   V p{(x+.5f*(y&1))*.016f,y*.016f*.8660254037844386f,-.004f};
   b.s.push_back({p,{},{},{},.008f,1.f,int(n+(y+100)*201+x+100),true});
  }
  b.init();return b;
 }
};
V inverse_rotate(V n,const Sphere&s){V v=-s.q;return n+cross(v,cross(v,n)+n*s.qw)*2.f;}
float noise(V p){
 int x=int(floorf(p.x)),y=int(floorf(p.y)),z=int(floorf(p.z));
 float u=p.x-x,v=p.y-y,w=p.z-z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 auto h=[](int i,int j,int k){return rand01(uint32_t(i)*73856093u^uint32_t(j)*19349663u^uint32_t(k)*83492791u);};
 float a=lerp(lerp(h(x,y,z),h(x+1,y,z),u),lerp(h(x,y+1,z),h(x+1,y+1,z),u),v);
 float b=lerp(lerp(h(x,y,z+1),h(x+1,y,z+1),u),lerp(h(x,y+1,z+1),h(x+1,y+1,z+1),u),v);
 return lerp(a,b,w);
}
float material_noise(V q){return .65f*noise(q*21.f)+.25f*noise(q*63.f)+.10f*noise(q*147.f);}
V micro_normal(V n,const Sphere&s){
 if(s.bed)return n;
 V t=norm(cross(n,std::abs(n.z)>.85f?V{1,0,0}:V{0,0,1})),u=cross(n,t);
 constexpr float eps=.004f,amp=.0008f;
 float dx=(material_noise(inverse_rotate(norm(n+t*eps),s))-material_noise(inverse_rotate(norm(n-t*eps),s)))/(2*eps);
 float dy=(material_noise(inverse_rotate(norm(n+u*eps),s))-material_noise(inverse_rotate(norm(n-u*eps),s)))/(2*eps);
 return norm(n-t*(amp*dx)-u*(amp*dy));
}
struct Material{V color;float rough;};
Material mat(const Sphere* s,V p,V n){
 if(!s){float q=.94f+.06f*sinf(p.x*521+p.y*71)*sinf(p.y*486-p.x*51);return {V{.022f,.030f,.039f}*q,.82f};}
 if(s->bed){float a=rand01(s->id+3);return {lerp(V{.028f,.038f,.048f},V{.075f,.092f,.105f},a),.82f};}
 float t=rand01(s->id+73),t2=rand01(s->id+853);V base;
 if(t<.66f)base=lerp(V{.27f,.135f,.063f},V{.70f,.46f,.22f},t2);
 else if(t<.92f)base=lerp(V{.28f,.31f,.34f},V{.61f,.67f,.72f},t2);
 else base=lerp(V{.055f,.065f,.074f},V{.19f,.22f,.26f},t2);
 V q=inverse_rotate(n,*s);
 // Fine mineral discoloration and streaks are stable local material texture.
 float texture=material_noise(q);float u=.76f+.28f*texture;
 return {base*u,clamp(lerp(.39f,.66f,rand01(s->id+994))+.12f*(texture-.5f),.3f,.8f)};
}
struct Light{V center,axis,u,v,color;float area;};
Light light(V p,V t,V c,float sx,float sy){V n=norm(t-p),u=norm(cross(n,{0,0,1}));return {p,n,u*(sx*.5f),cross(u,n)*(sy*.5f),c,sx*sy};}
const std::array<Light,3> lights={
 light({-.48f,-.64f,.85f},{0,0,.04f},{8.5f,7.8f,6.9f},.72f,.48f),
 light({.68f,-.25f,.52f},{0,0,.05f},{3.2f,4.3f,5.5f},.50f,.43f),
 light({-.15f,.72f,.55f},{0,0,.04f},{6.4f,6.6f,7.1f},.55f,.27f)};
float g1(float x,float a2){return 2*x/(x+sqrtf(a2+(1-a2)*x*x));}
V shade(const BVH&b,V p,V n,V v,int id){
 V ng=n;auto m=mat(id<0?nullptr:&b.s[id],p,n);if(id>=0)n=micro_normal(n,b.s[id]);float nv=std::max(.0001f,dot(n,v)),a=m.rough*m.rough,a2=a*a;
 V col;
 // Broad environment term with three local visibility probes (not GI).
 V u=norm(cross(n,std::abs(n.z)>.85f?V{1,0,0}:V{0,0,1})),q=cross(n,u);
 float occ=0;
 for(int i=0;i<3;i++){float a=2*PI*i/3;V d=norm(n*.82f+u*cosf(a)*.57f+q*sinf(a)*.57f);if(b.cast(p+ng*.00003f,d,.055f,true,id).id>=0)occ+=1/3.f;}
 col+=m.color*V{.024f,.036f,.052f}*(1-.82f*occ);
 const std::array<V,4> samples={V{-.55f,-.55f,0},V{.55f,-.55f,0},V{-.55f,.55f,0},V{.55f,.55f,0}};
 for(const auto&l:lights)for(auto ss:samples){
  V delta=l.center+l.u*ss.x+l.v*ss.y-p;float dist=length(delta);V ldir=delta/dist;float nl=dot(n,ldir),ce=std::max(0.f,dot(l.axis,-ldir));
  if(nl<=0||dot(ng,ldir)<=0||ce<=0||b.cast(p+ng*.00003f,ldir,dist-.0001f,true,id).id>=0)continue;
  V H=norm(ldir+v);float nh=std::max(0.f,dot(n,H)),vh=std::max(0.f,dot(v,H)),f=.04f+.96f*powf(1-vh,5);
  float D=a2/(PI*powf(nh*nh*(a2-1)+1,2)),G=g1(nl,a2)*g1(nv,a2);
  V brdf=m.color*((1-f)/PI)+V{1,1,1}*(D*G*f/(4*nl*nv+.00001f));
  col+=brdf*l.color*(nl*ce*l.area/(dist*dist*4));
 }return col;
}
V trace(const BVH&b,V o,V d){
 float plane=d.z<-.00001f?-o.z/d.z:1e9f;if(plane<0)plane=1e9;
 Hit h=b.cast(o,d,plane);
 if(h.id>=0){V p=o+d*h.t,n=norm(p-b.s[h.id].p);return shade(b,p,n,-d,h.id);}
 if(plane<20){V p=o+d*plane;float fade=clamp((plane-2.5f)/5.0f);fade=fade*fade*(3-2*fade);return lerp(shade(b,p,{0,0,1},-d,-1),V{.009f,.013f,.018f},fade);}
 return {.009f,.013f,.018f};
}
float film(float a){a=std::max(a,0.f);a=clamp(a*(2.51f*a+.03f)/(a*(2.43f*a+.59f)+.14f));return a<.0031308f?12.92f*a:1.055f*powf(a,1/2.4f)-.055f;}
void render(Input&in,int frame,const std::string&path,int w,int h,int aa,bool rough,int shutter,bool macro){
 vector<BVH> b;for(int i=0;i<(shutter?3:1);i++)b.push_back(in.read(frame,shutter==2?0:i,rough));
 V eye=macro?V{.46f,-.49f,.28f}:V{.96f,-1.14f,1.05f};
 V target=macro?V{.03f,-.03f,.065f}:V{0,0,.035f};
 V d=norm(target-eye),r=norm(cross(d,{0,0,1})),u=cross(r,d);
 float scale=macro?.63f:(rough?1.39f:3.50f);
 vector<uint8_t> pixels(size_t(w)*h*3);
 omp_set_num_threads(4);
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){
  V col;int n=0;
  for(int k=0;k<(int)b.size();k++)for(int j=0;j<aa;j++)for(int i=0;i<aa;i++){
   float dx=aa==1?(k==0?.5f:k==1?.25f:.75f):(i+.5f)/aa,dy=aa==1?(k==0?.5f:k==1?.75f:.25f):(j+.5f)/aa;
   float X=((x+dx)/w-.5f)*scale*w/h,Y=(.5f-(y+dy)/h)*scale;
   V o=eye+r*X+u*Y,ray=d;
   if(macro){
    // Thin-lens ray bundle aimed at physical focus plane, small circular aperture.
    int sample=k*aa*aa+j*aa+i;
    float phi=sample*2.39996323f+2*PI*rand01(uint32_t(y*w+x));
    float rad=.0045f*sqrtf((sample+.5f)/(float(b.size())*aa*aa));
    V lens=r*(rad*cosf(phi))+u*(rad*sinf(phi));
    V focus=target+r*X+u*Y;o=eye+lens;ray=norm(focus-o);
   }
   col+=trace(b[k],o,ray);n++;
  }
  col=col/float(n);pixels[(y*w+x)*3]=uint8_t(film(col.x)*255+.5f);pixels[(y*w+x)*3+1]=uint8_t(film(col.y)*255+.5f);pixels[(y*w+x)*3+2]=uint8_t(film(col.z)*255+.5f);
 }
 std::ofstream f(path,std::ios::binary);f<<"P6\n"<<w<<" "<<h<<"\n255\n";f.write((char*)pixels.data(),pixels.size());if(!f)throw std::runtime_error("write");
}
int main(int argc,char**argv)try{
 if(argc!=11)throw std::runtime_error("frames out start end w h aa rough blur macro");
 Input in(argv[1]);int a=std::stoi(argv[3]),b=std::stoi(argv[4]),w=std::stoi(argv[5]),h=std::stoi(argv[6]),aa=std::stoi(argv[7]);
 bool rough=std::stoi(argv[8])!=0,macro=std::stoi(argv[10])!=0;int shutter=std::stoi(argv[9]);if(shutter<0||shutter>2)throw std::runtime_error("shutter: 0 snapshot, 1 native three-state, 2 repeated-state control");
 if(a<0||b<a||b>=int(in.frames)||w<100||w>1280||h<100||h>1280||aa<1||aa>3)throw std::runtime_error("bounds");
 std::filesystem::path dir(argv[2]);if(!std::filesystem::create_directory(dir))throw std::runtime_error("new dir");
 auto start=std::chrono::steady_clock::now();
 for(int f=a;f<=b;f++){auto t=std::chrono::steady_clock::now();auto name=std::to_string(1000+f).substr(1)+".ppm";render(in,f,(dir/name).string(),w,h,aa,rough,shutter,macro);std::cout<<"frame "<<f<<" render_s "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-t).count()<<"\n"<<std::flush;}
 std::cout<<"total_s "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<"\n";
 return 0;
}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
