// Deterministic bounded exact-triangle dielectric ray witness. No external
// dependencies or textures. Unpolarized Fresnel/Snell, Beer-Lambert,
 // deterministic approximate frost. Analytical studio radiance, not calibrated.
#include <algorithm>
#include <atomic>
#include <array>
#include <cmath>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <limits>
#include <numeric>
#include <stdexcept>
#include <vector>
#include <omp.h>
using std::vector;
struct V{float x=0,y=0,z=0;V operator+(V o)const{return {x+o.x,y+o.y,z+o.z};}V operator-(V o)const{return {x-o.x,y-o.y,z-o.z};} V operator*(float s)const{return{x*s,y*s,z*s};}V operator*(V o)const{return{x*o.x,y*o.y,z*o.z};}V operator/(float s)const{return *this*(1/s);}float operator[](int i)const{return i==0?x:i==1?y:z;}};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
V norm(V v){return v/std::sqrt(dot(v,v));}
V mn(V a,V b){return {std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)};}
V mx(V a,V b){return {std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)};}
struct Box{V lo{1e9,1e9,1e9},hi{-1e9,-1e9,-1e9};void add(V p){lo=mn(lo,p);hi=mx(hi,p);}void add(Box b){add(b.lo);add(b.hi);}
bool hit(V o,V d,float lim)const{float a=0,b=lim;for(int k=0;k<3;k++){float v=d[k];if(std::abs(v)<1e-9){if(o[k]<lo[k]||o[k]>hi[k])return false;continue;}float t=(lo[k]-o[k])/v,u=(hi[k]-o[k])/v;if(t>u)std::swap(t,u);a=std::max(a,t);b=std::min(b,u);if(a>b)return false;}return true;}};
struct Tri{V a,b,c,n,mid;Box box;};
struct Node{Box box;int left=-1,right=-1,start=0,end=0;};
struct Hit{float t=1e9;V n;int index=-1;};
struct BVH{
 vector<Tri> tris;vector<int> idx;vector<Node> nodes;
 int build(int a,int b){int id=nodes.size();nodes.emplace_back();Box box,cb;for(int i=a;i<b;i++){box.add(tris[idx[i]].box);cb.add(tris[idx[i]].mid);}nodes[id].box=box;
 if(b-a<=8){nodes[id].start=a;nodes[id].end=b;return id;}
 V d=cb.hi-cb.lo;int ax=d.x>d.y?(d.x>d.z?0:2):(d.y>d.z?1:2),m=(a+b)/2;
 std::nth_element(idx.begin()+a,idx.begin()+m,idx.begin()+b,[&](int p,int q){return tris[p].mid[ax]<tris[q].mid[ax];});
 int l=build(a,m),r=build(m,b);nodes[id].left=l;nodes[id].right=r;return id;}
 void init(){idx.resize(tris.size());std::iota(idx.begin(),idx.end(),0);if(!idx.empty())build(0,idx.size());}
 Hit cast(V o,V d,float maxdist=1e9)const{Hit h;h.t=maxdist;if(nodes.empty())return h;int stack[128],sp=0;stack[sp++]=0;
 while(sp){auto &n=nodes[stack[--sp]];if(!n.box.hit(o,d,h.t))continue;
 if(n.left>=0){stack[sp++]=n.left;stack[sp++]=n.right;continue;}
 for(int k=n.start;k<n.end;k++){int i=idx[k];auto&t=tris[i];V e=t.b-t.a,f=t.c-t.a,p=cross(d,f);float det=dot(e,p);if(std::abs(det)<1e-10)continue;float inv=1/det;V s=o-t.a;float u=dot(s,p)*inv;if(u<0||u>1)continue;V q=cross(s,e);float v=dot(d,q)*inv;if(v<0||u+v>1)continue;float r=dot(f,q)*inv;if(r>1e-5&&r<h.t){h={r,t.n,i};}}
 }return h;}
};
BVH load(const std::string& path){std::ifstream f(path,std::ios::binary);uint32_t nv=0,nt=0;f.read((char*)&nv,4);f.read((char*)&nt,4);if(nv>2000000||nt>4000000||nv==0||nt==0)throw std::runtime_error("bounds");vector<V> v(nv);for(auto&p:v)f.read((char*)&p,12);BVH b;b.tris.reserve(nt);
 for(unsigned i=0;i<nt;i++){uint32_t a[3];f.read((char*)a,12);if(*std::max_element(a,a+3)>=nv)throw std::runtime_error("index");Tri t{v[a[0]],v[a[1]],v[a[2]],{}, {}, {}};t.n=norm(cross(t.b-t.a,t.c-t.a));t.mid=(t.a+t.b+t.c)/3;t.box.add(t.a);t.box.add(t.b);t.box.add(t.c);b.tris.push_back(t);}if(!f)throw std::runtime_error("file");b.init();return b;}
float clamp(float x,float l=0,float h=1){return std::min(h,std::max(l,x));}
float smooth(float a,float b,float x){float t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
struct Light{V axis,side,up,col;float sx,sy;};
Light makeLight(V axis,V c,float sx,float sy){axis=norm(axis);V side=norm(cross(axis,{0,0,1}));return {axis,side,cross(side,axis),c,sx,sy};}
const std::array<Light,3> lights={makeLight({-3,-2,2.4},{5.8,7.5,9},.32,.14),makeLight({3,2,1.3},{8,5.8,3.7},.42,.09),makeLight({-1,3,1},{2.6,5.2,8.8},.36,.085)};
V env(V d){V c=V{.035,.060,.10}*(.7f+.3f*clamp(d.z));for(auto l:lights){float z=dot(d,l.axis);if(z>.3){float u=std::abs(dot(d,l.side)/z),v=std::abs(dot(d,l.up)/z);float k=(1-smooth(l.sx*.83,l.sx,u))*(1-smooth(l.sy*.8,l.sy,v));c=c+l.col*k;}}return c;}
float floorZ=-.50f;
std::atomic<unsigned long long> insideMiss{0},mediumMismatch{0},hitCount{0};
V background(V o,V d){if(d.z<-.0001){float t=(floorZ-o.z)/d.z;if(t>0){V p=o+d*t;float h=std::exp(-.08f*((p.x+1.6f)*(p.x+1.6f)+(p.y-1.4f)*(p.y-1.4f)));float fine=.985f+.015f*std::sin(52*p.x+13*p.y)*std::sin(61*p.y);return (V{.023,.035,.055}+V{.045,.065,.095}*h)*fine;}}return env(d);}
float fresnel(float ci,float ct,float n1,float n2){float a=(n1*ci-n2*ct)/(n1*ci+n2*ct),b=(n1*ct-n2*ci)/(n1*ct+n2*ci);return .5f*(a*a+b*b);}
V trace(const BVH& b,V o,V d,bool inside,int depth,float throughput,int surface){
 if(throughput<.001)return {};
 if(depth>10)return inside?V{}:background(o,d);
 Hit h=b.cast(o,d);if(h.index<0){if(inside)insideMiss++;return inside?V{}:background(o,d);}
 V p=o+d*h.t;bool front=dot(d,h.n)<0;hitCount++;if(inside==front)mediumMismatch++;inside=!front;V n=front?h.n:h.n*(-1);float ci=clamp(-dot(n,d));
 float n1=inside?1.31f:1.f,n2=inside?1.f:1.31f,eta=n1/n2;
 float sin2=eta*eta*(1-ci*ci);V rd=norm(d+n*(2*ci));V result;
 float F=sin2>=1?1:fresnel(ci,std::sqrt(std::max(0.f,1-sin2)),n1,n2);
 // Small conservative diffuse surface-scatter fraction; studio irradiance
 // approximated from the same three panels; not calibrated frost transport.
 float frost=surface==0?0.f:.075f;
 V diffuse{.025,.035,.050};
 for(auto l:lights)diffuse=diffuse+l.col*(.13f*std::max(0.f,dot(n,l.axis)));
 V reflected=trace(b,p+rd*.00007f,rd,inside,depth+1,throughput*F,surface);
 result=reflected*F;
 if(sin2<1){float ct=std::sqrt(1-sin2);V td=norm(d*eta+n*(eta*ci-ct));
  V trans=trace(b,p+td*.00007f,td,!inside,depth+1,throughput*(1-F),surface);
  result=result+(trans*(1-frost)+diffuse*frost)*(1-F);
 }
 if(inside)result=result*V{std::exp(-h.t*.12f),std::exp(-h.t*.025f),std::exp(-h.t*.009f)};
 return result;
}
float film(float x){x=std::max(x,0.f);x=clamp(x*(2.51f*x+.03f)/(x*(2.43f*x+.59f)+.14f));return x<.0031308f?12.92f*x:1.055f*std::pow(x,1/2.4f)-.055f;}
int main(int argc,char**argv)try{
 if(argc<6||argc>7)throw std::runtime_error("mesh out w spp frost");
 int w=std::stoi(argv[3]),s=std::stoi(argv[4]),f=std::stoi(argv[5]);if(w<128||w>1600||s<1||s>4||f<0||f>1)throw std::runtime_error("limits");
 BVH b=load(argv[1]);bool column=argc==7&&std::string(argv[6])=="column";if(column)floorZ=-3.f;V eye=column?V{6,-8,5}:V{1.5,-3.4,6.8};V d=norm(eye*(-1)),r=norm(cross(d,{0,0,1})),u=norm(cross(r,d));
 vector<unsigned char> pix(size_t(w)*w*3);
 omp_set_num_threads(4);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<w;y++)for(int x=0;x<w;x++){
 V col;
 for(int j=0;j<s;j++)for(int i=0;i<s;i++){float X=((x+(i+.5f)/s)/w-.5f)*6.35f,Y=(.5f-(y+(j+.5f)/s)/w)*6.35f;col=col+trace(b,eye+r*X+u*Y,d,false,0,1,f);}
 col=col/float(s*s);
 pix[(y*w+x)*3]=uint8_t(clamp(film(col.x))*255+.5f);pix[(y*w+x)*3+1]=uint8_t(clamp(film(col.y))*255+.5f);pix[(y*w+x)*3+2]=uint8_t(clamp(film(col.z))*255+.5f);
 }
 std::ofstream out(argv[2],std::ios::binary);out<<"P6\n"<<w<<" "<<w<<"\n255\n";out.write((char*)pix.data(),pix.size());if(!out)throw std::runtime_error("write");
 std::cout<<"triangles "<<b.tris.size()<<" nodes "<<b.nodes.size()<<" hits "<<hitCount<<" insideMiss "<<insideMiss<<" mediumMismatch "<<mediumMismatch<<"\n";return 0;
}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
