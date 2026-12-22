// Local 3D soft-sphere DEM witness, inspired by Cundall & Strack (1979).
// SI units, no calibrated material inference. Linear spring/dashpot,
// tangential history, Coulomb cap, rotational state and rolling resistance.
#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <random>
#include <stdexcept>
#include <vector>
using std::vector;
constexpr double pi=3.14159265358979323846;
struct V{
 double x=0,y=0,z=0;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator-()const{return{-x,-y,-z};}
 V operator*(double s)const{return{x*s,y*s,z*s};}
 V operator/(double s)const{return *this*(1/s);}
 V&operator+=(V a){x+=a.x;y+=a.y;z+=a.z;return*this;}
 V&operator-=(V a){x-=a.x;y-=a.y;z-=a.z;return*this;}
};
double dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
double len(V a){return std::sqrt(dot(a,a));}
V unit(V a){double d=len(a);return d>1e-15?a/d:V{};}
V tangent(V a,V n){return a-n*dot(a,n);}
struct Q{double w=1,x=0,y=0,z=0;
 Q mul(Q b)const{return{w*b.w-x*b.x-y*b.y-z*b.z,w*b.x+x*b.w+y*b.z-z*b.y,w*b.y-x*b.z+y*b.w+z*b.x,w*b.z+x*b.y-y*b.x+z*b.w};}
 void step(V omega,double dt){double a=len(omega)*dt*.5;if(a>1e-15){V v=unit(omega)*sin(a);*this=Q{cos(a),v.x,v.y,v.z}.mul(*this);}
 double n=sqrt(w*w+x*x+y*y+z*z);w/=n;x/=n;y/=n;z/=n;}
};
struct Particle{V p,v,w,f,tau;Q q;double r,m,I;};
struct History{int other;V xi;};
struct Contact{V force,ft,xi;double fn,normalE,tangentE;};
constexpr double kn=30000,kt=.45*kn,g=9.81,wall_mu=.45,rolling=.065;
constexpr double bedr=.008,bedstep=.016,bedz=-.004;
const double zeta=-std::log(.45)/std::sqrt(pi*pi+std::log(.45)*std::log(.45));
Contact law(V n,V relative,V old,double overlap,double me,double mu,double dt){
 double vn=dot(relative,n);double gn=2*zeta*sqrt(kn*me),gt=.45*gn;
 double fn=std::max(0.,kn*overlap-gn*vn);V vt=tangent(relative,n);
 // Transport contact memory to the updated tangent plane. Its norm can
 // shrink under projection; this is a dissipative approximation, not exact transport.
 V xi=tangent(old,n)+vt*dt,ft=-xi*kt-vt*gt;double mag=len(ft),cap=mu*fn;
 if(mag>cap){ft=mag>0?ft*(cap/mag):V{};xi=-(ft+vt*gt)/kt;}
 if(mu==0||fn==0){xi={};ft={};}
 return{n*fn+ft,ft,xi,fn,.5*kn*overlap*overlap,.5*kt*dot(xi,xi)};
}
struct Grid{
 static constexpr double cell=.023,lo=-2.45,zlo=-.12;
 static constexpr int n=215,nz=55,N=n*n*nz;
 vector<int>head,stamp,next;int epoch=1;
 Grid(int count):head(N,-1),stamp(N),next(count){}
 std::array<int,3> coord(V p)const{return{int(floor((p.x-lo)/cell)),int(floor((p.y-lo)/cell)),int(floor((p.z-zlo)/cell))};}
 bool valid(int x,int y,int z)const{return x>=0&&x<n&&y>=0&&y<n&&z>=0&&z<nz;}
 int index(int x,int y,int z)const{return(z*n+y)*n+x;}
 void reset(const vector<Particle>&p){
  if(++epoch==std::numeric_limits<int>::max()){std::fill(stamp.begin(),stamp.end(),0);epoch=1;}
  for(int i=0;i<(int)p.size();i++){auto c=coord(p[i].p);if(!valid(c[0],c[1],c[2]))throw std::runtime_error("particle escaped bounds");
   int k=index(c[0],c[1],c[2]);if(stamp[k]!=epoch){head[k]=-1;stamp[k]=epoch;}next[i]=head[k];head[k]=i;}
 }
};
struct Sim{
 vector<Particle> p;
 vector<vector<History>> old,next;
 Grid grid;double mu=.55,R=.15,elastic=0,max_overlap=0,instantOverlap=0;int pairs=0;bool gate=true,rough=false;
 explicit Sim(vector<Particle>a):p(std::move(a)),old(p.size()),next(p.size()),grid(p.size()){for(auto&v:old)v.reserve(12);for(auto&v:next)v.reserve(12);}
 V history(int i,int j)const{for(const auto& h:old[i])if(h.other==j)return h.xi;return{};}
 void roll(Particle&a,Particle&b,V n,double fn,double dt){
  V rel=tangent(a.w-b.w,n);double l=len(rel);if(l<1e-12)return;
  double re=a.r*b.r/(a.r+b.r);
  double tau=std::min(rolling*fn*re,l/(dt*(1/a.I+1/b.I)));
  V v=rel*(-tau/l);a.tau+=v;b.tau-=v;
 }
 void pair(int i,int j,double dt){
  auto&a=p[i];auto&b=p[j];V d=a.p-b.p;double rs=a.r+b.r,d2=dot(d,d);
  if(d2>=rs*rs||d2<1e-20)return;
  double dist=sqrt(d2),overlap=rs-dist;V n=d/dist;
  // Common contact point gives equal/opposite pair torques about origin.
  V ra=n*(-(a.r-overlap*.5)),rb=n*(b.r-overlap*.5);
  V relative=a.v+cross(a.w,ra)-b.v-cross(b.w,rb);
  auto c=law(n,relative,history(i,j),overlap,a.m*b.m/(a.m+b.m),mu,dt);
  a.f+=c.force;b.f-=c.force;a.tau+=cross(ra,c.ft);b.tau+=cross(rb,-c.ft);
  roll(a,b,n,c.fn,dt);
  next[i].push_back({j,c.xi});elastic+=c.normalE+c.tangentE;pairs++;
  instantOverlap=std::max(instantOverlap,overlap/std::min(a.r,b.r));
 }
 void wall(int i,V n,double overlap,int id,double dt){
  if(overlap<=0)return;
  auto&a=p[i];V arm=n*(-(a.r-overlap));
  auto c=law(n,a.v+cross(a.w,arm),history(i,id),overlap,a.m,wall_mu,dt);
  a.f+=c.force;a.tau+=cross(arm,c.ft);next[i].push_back({id,c.xi});
  V wr=tangent(a.w,n);double l=len(wr);
  if(l>1e-12){double rr=std::min(rolling*c.fn*a.r,l*a.I/dt);a.tau+=wr*(-rr/l);}
  elastic+=c.normalE+c.tangentE;instantOverlap=std::max(instantOverlap,overlap/a.r);
 }
 void bed(int i,double dt){
  if(!rough||p[i].p.z>p[i].r+bedz+bedr)return;
  auto a=p[i].p;int gy=int(std::llround(a.y/(bedstep*.8660254037844386)));
  for(int iy=gy-2;iy<=gy+2;iy++){
   int gx=int(std::llround(a.x/bedstep-.5*(iy&1)));
   for(int ix=gx-2;ix<=gx+2;ix++){
    V center{(ix+.5*(iy&1))*bedstep,iy*bedstep*.8660254037844386,bedz};
    V delta=a-center;double dist2=dot(delta,delta),rr=p[i].r+bedr;
    if(dist2<rr*rr&&dist2>1e-20){double d=sqrt(dist2);wall(i,delta/d,rr-d,-10-(ix+220)*441-(iy+220),dt);}
   }
  }
 }
 void step(double dt){
  grid.reset(p);elastic=0;instantOverlap=0;pairs=0;
  for(int i=0;i<(int)p.size();i++){p[i].f={0,0,-g*p[i].m};p[i].tau={};next[i].clear();}
  for(int i=0;i<(int)p.size();i++){
   auto c=grid.coord(p[i].p);
   for(int dz=-1;dz<=1;dz++)for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
    int x=c[0]+dx,y=c[1]+dy,z=c[2]+dz;if(!grid.valid(x,y,z))continue;
    int k=grid.index(x,y,z);if(grid.stamp[k]!=grid.epoch)continue;
    for(int j=grid.head[k];j>=0;j=grid.next[j])if(j>i)pair(i,j,dt);
   }
   wall(i,{0,0,1},p[i].r-p[i].p.z,-1,dt);bed(i,dt);
   if(gate){V q{p[i].p.x,p[i].p.y,0};double r=len(q);if(r>1e-12)wall(i,-q/r,r+p[i].r-R,-2,dt);}
  }
  // First-order symplectic position update. Dissipative contact forces do
  // not describe a conservative Hamiltonian; convergence checked empirically.
  for(auto&a:p){a.v+=a.f*(dt/a.m);a.w+=a.tau*(dt/a.I);a.p+=a.v*dt;a.q.step(a.w,dt);}
  old.swap(next);max_overlap=std::max(max_overlap,instantOverlap);
 }
 struct Stats{double mass=0,kin=0,rot=0,pot=0,elastic=0,q95=0,q99=0,maxr=0,h99=0,maxspeed=0,meanSpeed=0;int contacts=0;};
 Stats stats()const{
  Stats s;vector<double>r,z;r.reserve(p.size());z.reserve(p.size());
  for(const auto&a:p){s.mass+=a.m;s.kin+=.5*a.m*dot(a.v,a.v);s.rot+=.5*a.I*dot(a.w,a.w);s.pot+=a.m*g*a.p.z;
   double rr=hypot(a.p.x,a.p.y)+a.r;double vv=len(a.v);r.push_back(rr);z.push_back(a.p.z+a.r);
   s.maxspeed=std::max(s.maxspeed,vv);s.meanSpeed+=vv;
   if(!std::isfinite(a.p.x+a.p.y+a.p.z+vv))throw std::runtime_error("nonfinite");
  }std::sort(r.begin(),r.end());std::sort(z.begin(),z.end());s.q95=r[size_t(.95*(r.size()-1))];s.q99=r[size_t(.99*(r.size()-1))];s.maxr=r.back();s.h99=z[size_t(.99*(z.size()-1))];s.meanSpeed/=p.size();s.elastic=elastic;s.contacts=pairs;return s;
 }
};
vector<Particle> grains(int seed,double radius,double height,double r0){
 std::mt19937 rng(seed);std::uniform_real_distribution<double> U(-1,1);vector<Particle> p;
 double spacing=2*r0*1.08+.0005;
 for(int k=0;;k++){double z=r0*1.08+.003+k*spacing;if(z+r0>height)break;
  for(int iy=-int(radius/spacing*2);iy<=int(radius/spacing*2);iy++)for(int ix=-int(radius/spacing*2);ix<=int(radius/spacing*2);ix++){
   double x=(ix+.5*(iy&1)+.28*(k&1))*spacing,y=(iy*.8660254+.25*(k&1))*spacing;
   double r=r0*(1+.065*U(rng));x+=.00012*U(rng);y+=.00012*U(rng);
   if(hypot(x,y)+r>radius-.0008)continue;
   Particle a{};a.p={x,y,z+.00012*U(rng)};a.r=r;a.m=2500*(4*pi/3)*r*r*r;a.I=.4*a.m*r*r;
   // Initial visual orientation, stable deterministic and independently spun.
   V axis=unit({U(rng),U(rng),U(rng)});double th=pi*U(rng);a.q={cos(th),axis.x*sin(th),axis.y*sin(th),axis.z*sin(th)};
   p.push_back(a);
  }
 }return p;
}
void snapshot(std::ofstream& o,const Sim&s){
 for(const auto&a:s.p){float v[14]={(float)a.p.x,(float)a.p.y,(float)a.p.z,(float)a.r,(float)a.v.x,(float)a.v.y,(float)a.v.z,(float)a.w.x,(float)a.w.y,(float)a.w.z,(float)a.q.w,(float)a.q.x,(float)a.q.y,(float)a.q.z};o.write((const char*)v,sizeof(v));}
}
void row(std::ofstream& o,int frame,const Sim&s){
 auto a=s.stats();o<<frame<<","<<frame/24.<<","<<a.mass<<","<<a.kin<<","<<a.rot<<","<<a.pot<<","<<a.elastic<<","<<a.q95<<","<<a.q99<<","<<a.maxr<<","<<a.h99<<","<<a.maxspeed<<","<<a.meanSpeed<<","<<s.instantOverlap<<","<<s.max_overlap<<","<<a.contacts<<"\n";
}
void run(const Sim& initial,const std::string& path,double mu,int sub,int frames){
 std::filesystem::path root(path);if(!std::filesystem::create_directory(root))throw std::runtime_error("new dir");
 Sim s=initial;s.gate=false;s.mu=mu;s.max_overlap=0;double dt=1./24./sub;
 auto start=std::chrono::steady_clock::now();
 std::ofstream out(root/"frames.bin",std::ios::binary),log(root/"history.csv");
 uint32_t hdr[4]={uint32_t(s.p.size()),uint32_t(frames+1),3,14};out.write((char*)hdr,sizeof(hdr));
 log<<"frame,time,mass,trans_energy,rot_energy,potential,elastic,r95,r99,max_radius,h99,max_speed,mean_speed,overlap,max_overlap,contacts\n"<<std::setprecision(12);
 // Actual shutter samples at current time and +1/6, +1/3 frame;
 // full exposure interval = 1/72 s. No video or position interpolation.
 for(int f=0;f<=frames;f++){
  row(log,f,s);snapshot(out,s);
  if(f%12==0){auto a=s.stats();std::cout<<path<<" frame "<<f<<" r95 "<<a.q95<<" h99 "<<a.h99<<" maxoverlap "<<s.max_overlap<<" meanv "<<a.meanSpeed<<"\n"<<std::flush;}
  for(int k=1;k<=(f==frames?sub/3:sub);k++){s.step(dt);if(k==sub/6||k==sub/3)snapshot(out,s);}
 }
 if(!out||!log)throw std::runtime_error("write");
 std::cout<<"FINAL "<<path<<" seconds "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<"\n";
}
int main(int argc,char**argv)try{
 if(argc!=6&&argc!=7)throw std::runtime_error("seed substeps frames radius-grain output [rough]");
 int seed=std::stoi(argv[1]),sub=std::stoi(argv[2]),frames=std::stoi(argv[3]);double r0=std::stod(argv[4]);if(sub<120||sub>360||sub%6||frames<12||frames>96||r0<.009||r0>.014)throw std::runtime_error("bounds");
 std::filesystem::path out(argv[5]);if(!std::filesystem::create_directory(out))throw std::runtime_error("new dir");
 Sim s(grains(seed,.15,.30,r0));s.rough=argc==7&&std::string(argv[6])=="rough";double dt=1./24./sub;std::cout<<"N "<<s.p.size()<<" dt "<<dt<<"\n";
 auto start=std::chrono::steady_clock::now();
 for(int i=0;i<36*sub;i++)s.step(dt);
 auto a=s.stats();std::cout<<"SETTLED mass "<<a.mass<<" r95 "<<a.q95<<" h99 "<<a.h99<<" meanv "<<a.meanSpeed<<" maxoverlap "<<s.max_overlap<<" seconds "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<"\n"<<std::flush;
 // All branches use the same settled microstate (including contact memory).
 run(s,(out/"low").string(),.10,sub,frames);
 run(s,(out/"high").string(),.60,sub,frames);
 run(s,(out/"high-halfdt").string(),.60,2*sub,frames);
 return 0;
}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
