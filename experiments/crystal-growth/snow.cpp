// Conservative, synchronous mesoscopic hex-prism growth witness.
// Gravner & Griffeath, PRE 79, 011601 (2009), equations (1a,b), (2)-(4).
// Independently authored implementation; closed periodic box, no drift/noise.
#include <array>
#include <vector>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <cmath>
#include <numeric>
#include <algorithm>
#include <stdexcept>
#include <chrono>
#include <filesystem>
#include <iomanip>
#include <omp.h>
using std::vector;
using std::array;
struct Rules {
 double rho=.14,kappa=.1;
 double beta[4][2]={{0,3},{1.4,1.4},{1.4,1},{1,1}};
 double mu[4][2]={{0,.002},{.005,.001},{.005,.001},{.001,.001}};
};
struct Sim {
 int n,nz,N; Rules p;
 vector<double> d,b,tmp;
 vector<uint8_t> a,next;
 vector<int> birth;
 vector<array<int,8>> adj;
 const array<array<int,3>,8> dirs={{{1,0,0},{0,1,0},{-1,1,0},{-1,0,0},{0,-1,0},{1,-1,0},{0,0,1},{0,0,-1}}};
 int id(int x,int y,int z) const {return (((z+nz)%nz)*n+(y+n)%n)*n+(x+n)%n;}
 Sim(int n_,int z_,Rules r):n(n_),nz(z_),N(n*n*nz),p(r),d(N,p.rho),b(N),tmp(N),a(N),next(N),birth(N,-1),adj(N){
  for(int z=0;z<nz;z++)for(int y=0;y<n;y++)for(int x=0;x<n;x++){
   auto i=id(x,y,z);
   for(int k=0;k<8;k++) adj[i][k]=id(x+dirs[k][0],y+dirs[k][1],z+dirs[k][2]);
   int q=x-n/2,r=y-n/2;
   if(z==nz/2 && std::max({abs(q),abs(r),abs(q+r)})<=2){a[i]=1;b[i]=1;d[i]=0;birth[i]=0;}
  }
 }
 void step(int t){
  // Reflecting at impermeable ice. Pairwise symmetric weights; each
  // substep is a mass-conserving stochastic matrix on nonattached cells.
  #pragma omp parallel for schedule(static)
  for(int i=0;i<N;i++){
   if(a[i]){tmp[i]=0;continue;}
   auto j=adj[i];double u=d[i],s=u;
   for(int k=0;k<6;k++)s+=a[j[k]]?u:d[j[k]];
   tmp[i]=s/7.;
  }
  #pragma omp parallel for schedule(static)
  for(int i=0;i<N;i++){
   if(a[i]){next[i]=1;continue;}
   auto j=adj[i];double u=tmp[i];
   d[i]=(4./7.)*u+(3./14.)*((a[j[6]]?u:tmp[j[6]])+(a[j[7]]?u:tmp[j[7]]));
   int nh=0,nv=0;for(int k=0;k<6;k++)nh+=a[j[k]];nv=a[j[6]]||a[j[7]];
   next[i]=0;
   if(nh+nv==0)continue;
   int h=std::min(3,nh);
   // Freeze, attach, melt. The mask is frozen for the whole update.
   double freeze=(1-p.kappa)*d[i];b[i]+=freeze;d[i]-=freeze;
   if(b[i]>=p.beta[h][nv]||(nh>=4&&nv)){
    next[i]=1;b[i]+=d[i];d[i]=0;birth[i]=t;
   }else{
    double melt=p.mu[h][nv]*b[i];b[i]-=melt;d[i]+=melt;
   }
  }
  a.swap(next);
 }
 struct Stats{double total,vapor,ice,boundary,min;int count,r,z;};
 Stats stats()const{
  Stats s{0,0,0,0,1e9,0,0,0};
  for(int i=0;i<N;i++){
   s.vapor+=d[i];s.total+=d[i]+b[i];s.min=std::min({s.min,d[i],b[i]});
   if(!std::isfinite(d[i]+b[i]))throw std::runtime_error("nonfinite");
   if(a[i]){s.ice+=b[i];s.count++;int q=i%n-n/2,r=(i/n)%n-n/2,z=i/(n*n)-nz/2;
   s.r=std::max(s.r,std::max({abs(q),abs(r),abs(q+r)}));s.z=std::max(s.z,abs(z));}
   else s.boundary+=b[i];
  }return s;
 }
 void save(const std::string& out)const{
  std::ofstream f(out);
  f<<"q,r,z,birth,mass\n"<<std::setprecision(12);
  for(int i=0;i<N;i++)if(a[i])f<<(i%n-n/2)<<","<<((i/n)%n-n/2)<<","<<(i/(n*n)-nz/2)<<","<<birth[i]<<","<<b[i]<<"\n";
 }
};
int main(int argc,char**argv)try{
 if(argc!=7) throw std::invalid_argument("n nz steps preset stride out");
 int n=std::stoi(argv[1]),nz=std::stoi(argv[2]),T=std::stoi(argv[3]),mode=std::stoi(argv[4]),stride=std::stoi(argv[5]);
 if(n<11||n>241||n%2==0||nz<5||nz>51||nz%2==0||T<1||T>30000||mode<0||mode>4||stride<1)throw std::invalid_argument("bounded args");
 Rules p;
 if(mode==1){p.mu[1][0]=p.mu[2][0]=.010;}
 if(mode==2){p.beta[0][1]=p.beta[1][0]=p.beta[2][0]=p.beta[1][1]=1.4;p.mu[0][1]=p.mu[1][0]=p.mu[2][0]=.005;}
 if(mode==3){p.rho=.20;p.beta[0][1]=5.;p.beta[1][0]=p.beta[2][0]=p.beta[1][1]=1.15;p.mu[1][0]=p.mu[2][0]=.004;}
 if(mode==4){p.rho=.10;p.beta[0][1]=1.;p.beta[1][0]=p.beta[2][0]=2.; p.beta[1][1]=p.beta[2][1]=p.beta[3][0]=.5;p.beta[3][1]=1.;for(int h=0;h<4;h++)for(int v=0;v<2;v++)p.mu[h][v]=.01;}
 std::filesystem::path out(argv[6]);if(!std::filesystem::create_directory(out))throw std::invalid_argument("new dir");
 omp_set_num_threads(4);
 Sim s(n,nz,p);const auto m0=s.stats().total;
 std::ofstream log(out/"history.csv");log<<"step,total,vapor,boundary,ice,count,radius,zextent,min,relative_error\n"<<std::setprecision(14);
 auto start=std::chrono::steady_clock::now();
 int final=0;
 for(int t=0;t<=T;t++){
  if(t) s.step(t);
  if(t%stride==0||t==T){
   auto x=s.stats();log<<t<<","<<x.total<<","<<x.vapor<<","<<x.boundary<<","<<x.ice<<","<<x.count<<","<<x.r<<","<<x.z<<","<<x.min<<","<<(x.total-m0)/m0<<"\n"<<std::flush;
   if(x.min< -1e-14||std::abs(x.total-m0)>1e-8*m0)throw std::runtime_error("conservation/positivity");
   final=t;
   if(t% (stride*10)==0)std::cout<<t<<" cells "<<x.count<<" R "<<x.r<<" Z "<<x.z<<" err "<<(x.total-m0)/m0<<"\n"<<std::flush;
   if(x.r>=n/2-5||x.z>=nz/2-2)break;
  }
 }
 s.save((out/"crystal.csv").string());
 std::cout<<"FINAL "<<final<<" seconds "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<"\n";
 return 0;
}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
