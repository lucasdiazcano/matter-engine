// CPU offline orthographic scattering/absorption preview of solved scalar data.
// Linear Beer-Lambert, axis-aligned preintegrated shadow optical depth, HG
// single scattering + explicit low-energy ambient approximation. No per-frame
// fresh noise or procedural density. Approximate optics, not path tracing.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <vector>
#include <omp.h>
using std::vector;
constexpr float P=3.141592653589793f,L=2*P;
struct V{float x=0,y=0,z=0;V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}V operator*(float k)const{return{x*k,y*k,z*k};}V operator/(float k)const{return *this*(1/k);}V operator*(V b)const{return{x*b.x,y*b.y,z*b.z};}V&operator+=(V b){x+=b.x;y+=b.y;z+=b.z;return*this;}};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}V unit(V a){return a/std::sqrt(dot(a,a));}
float hg(float c,float g){return (1-g*g)/std::pow(1+g*g-2*g*c,1.5f);}
float clamp(float x,float a=0,float b=1){return std::clamp(x,a,b);}
float display(float a){a=std::max(0.f,a);a=clamp(a*(2.51f*a+.03f)/(a*(2.43f*a+.59f)+.14f));return a<.0031308f?12.92f*a:1.055f*std::pow(a,1/2.4f)-.055f;}
struct Vol{
 int n;float dx,sigma;vector<float> a,b,za,zb,ya,yb,xa,xb,fa,fb,gproj;V lo{P,P,P},hi{-P,-P,-P};
 int id(int i,int j,int k)const{return(i*n+j)*n+k;}
 Vol(int N,float ext,const char*file):n(N),dx(L/N),sigma(ext),a(N*N*N),b(a.size()),za(a.size()),zb(a.size()),ya(a.size()),yb(a.size()),xa(a.size()),xb(a.size()),fa(a.size()),fb(a.size()){
  std::ifstream f(file,std::ios::binary);f.read((char*)a.data(),4*a.size());f.read((char*)b.data(),4*b.size());if(!f||f.peek()!=EOF)throw std::runtime_error("input size");
  for(size_t i=0;i<a.size();i++)if(!std::isfinite(a[i]+b[i])||a[i]<-2e-6f||b[i]<-2e-6f)throw std::runtime_error("input");
  // Pair column integrals through piecewise constant voxel density.
  #pragma omp parallel for collapse(2)
  for(int i=0;i<n;i++)for(int j=0;j<n;j++){float A=0,B=0;for(int k=n-1;k>=0;k--){int q=id(i,j,k);float da=dx*std::max(0.f,a[q]),db=dx*std::max(0.f,b[q]);za[q]=A+.5f*da;zb[q]=B+.5f*db;A+=da;B+=db;}}
  #pragma omp parallel for collapse(2)
  for(int i=0;i<n;i++)for(int k=0;k<n;k++){float A=0,B=0,C=0,D=0;for(int j=n-1;j>=0;j--){int q=id(i,j,k),p=id(i,n-1-j,k);float da=dx*std::max(0.f,a[q]),db=dx*std::max(0.f,b[q]);ya[q]=A+.5f*da;yb[q]=B+.5f*db;A+=da;B+=db;
   da=dx*std::max(0.f,a[p]);db=dx*std::max(0.f,b[p]);fa[p]=C+.5f*da;fb[p]=D+.5f*db;C+=da;D+=db;}}
  #pragma omp parallel for collapse(2)
  for(int j=0;j<n;j++)for(int k=0;k<n;k++){float A=0,B=0;for(int i=0;i<n;i++){int q=id(i,j,k);float da=dx*std::max(0.f,a[q]),db=dx*std::max(0.f,b[q]);xa[q]=A+.5f*da;xb[q]=B+.5f*db;A+=da;B+=db;}}
  for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++)if(a[id(i,j,k)]+b[id(i,j,k)]>.00015f){
   V p{-P+(i+.5f)*dx,-P+(j+.5f)*dx,-P+(k+.5f)*dx};lo={std::min(lo.x,p.x),std::min(lo.y,p.y),std::min(lo.z,p.z)};hi={std::max(hi.x,p.x),std::max(hi.y,p.y),std::max(hi.z,p.z)};}
  V pad{dx*2,dx*2,dx*2};lo=lo-pad;hi=hi+pad;lo={std::max(lo.x,-P),std::max(lo.y,-P),std::max(lo.z,-P)};hi={std::min(hi.x,P),std::min(hi.y,P),std::min(hi.z,P)};
 }
 void prepare_gradient(V screen_right){
  gproj.resize(a.size());
  auto q=[&](int i,int j,int k){int s=id((i+n)%n,(j+n)%n,(k+n)%n);return a[s]+b[s];};
  #pragma omp parallel for collapse(2)
  for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++){
   V grad{(-q(i+2,j,k)+8*q(i+1,j,k)-8*q(i-1,j,k)+q(i-2,j,k))/(12*dx),(-q(i,j+2,k)+8*q(i,j+1,k)-8*q(i,j-1,k)+q(i,j-2,k))/(12*dx),(-q(i,j,k+2)+8*q(i,j,k+1)-8*q(i,j,k-1)+q(i,j,k-2))/(12*dx)};
   gproj[id(i,j,k)]=-dot(grad,screen_right); // warm buoyancy -> lighter density
  }
 }
 struct S{float a,b,za,zb,ya,yb,xa,xb,fa,fb,g;};
 S sample(V p)const{
  float X=clamp((p.x+P)/dx-.5f,0,n-1.0001f),Y=clamp((p.y+P)/dx-.5f,0,n-1.0001f),Z=clamp((p.z+P)/dx-.5f,0,n-1.0001f);
  int I=int(X),J=int(Y),K=int(Z);X-=I;Y-=J;Z-=K;S s{};
  for(int i=0;i<2;i++)for(int j=0;j<2;j++)for(int k=0;k<2;k++){
   int idx=id(I+i,J+j,K+k);float w=(i?X:1-X)*(j?Y:1-Y)*(k?Z:1-Z);
   s.a+=w*a[idx];s.b+=w*b[idx];s.za+=w*za[idx];s.zb+=w*zb[idx];s.ya+=w*ya[idx];s.yb+=w*yb[idx];s.xa+=w*xa[idx];s.xb+=w*xb[idx];s.fa+=w*fa[idx];s.fb+=w*fb[idx];if(!gproj.empty())s.g+=w*gproj[idx];}
  return s;
 }
};
bool box(V o,V d,V lo,V hi,float&t0,float&t1){
 t0=0;t1=100;const std::array<float,3> O{o.x,o.y,o.z},D{d.x,d.y,d.z},A{lo.x,lo.y,lo.z},B{hi.x,hi.y,hi.z};
 for(int i=0;i<3;i++){if(std::abs(D[i])<1e-7f){if(O[i]<A[i]||O[i]>B[i])return false;}else{float a=(A[i]-O[i])/D[i],b=(B[i]-O[i])/D[i];if(a>b)std::swap(a,b);t0=std::max(t0,a);t1=std::min(t1,b);}}
 return t1>t0;
}
uint32_t hash(uint32_t x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
int main(int argc,char**argv)try{
 if(argc!=8&&argc!=9&&argc!=10)throw std::runtime_error("n raw output size sigma scale step [column.raw gradient.raw]");
 int n=std::stoi(argv[1]),N=std::stoi(argv[4]);float sig=std::stof(argv[5]),scale=std::stof(argv[6]),ds0=std::stof(argv[7]);
 if(n<16||n>128||N<128||N>1200||sig<.1||sig>30||scale<1||scale>8||ds0<.005||ds0>.09)throw std::runtime_error("bounds");
 omp_set_num_threads(4);Vol vol(n,sig,argv[2]);vector<uint8_t> image(size_t(N)*N*3);vector<float> column(size_t(N)*N,0.f);bool project=argc>=9;bool grad=argc==10;vector<float> grad_image(size_t(N)*N,0.f);
 V target{0,0,-.15f},eye{3.6f,-9.5f,1.35f},d=unit(target-eye),r=unit(cross(d,{0,0,1})),u=cross(r,d);
 // Incoming directions for key(+z), back(+y), left(-x).
 if(grad)vol.prepare_gradient(r);
 float pz=hg(d.z,.20f),py=hg(d.y,.20f),px=hg(-d.x,.20f),pf=hg(-d.y,.20f);
 // RGB band coefficients are illustrative, not measured spectra.
 // Illustrative band-specific scattering and absorption; extinction is their sum.
 const V sa{1.f,.25f,.55f},sb{.12f,.75f,1.f},aa{.04f,1.25f,.55f},ab{1.3f,.23f,.06f};
 const V ea=sa+aa,eb=sb+ab;
 auto trans=[&](float qa,float qb){
    V optical=ea*qa+eb*qb;
    return V{std::exp(-sig*optical.x),std::exp(-sig*optical.y),std::exp(-sig*optical.z)};
 };
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){
  float sx=(x+.5f-N/2.f)/N*scale,sy=(N/2.f-y-.5f)/N*scale;
  V o=eye+r*sx+u*sy;float a,b;float v=clamp(1-.48f*(sx*sx+sy*sy)/(scale*scale));
  V bg=V{.010f,.015f,.026f}*v;V color{};V T{1,1,1};
  if(box(o,d,vol.lo,vol.hi,a,b)){
   int steps=std::max(1,int(std::ceil((b-a)/ds0)));float ds=(b-a)/steps;
   float jitter=project?.5f:.18f+.64f*float(hash(uint32_t(x+y*N))&65535)/65535.f;
   for(int j=0;j<steps&&(project||std::max({T.x,T.y,T.z})>.002f);j++){
    V p=o+d*(a+(j+jitter)*ds);auto s=vol.sample(p);float q=std::max(0.f,s.a+s.b);
    column[size_t(y)*N+x]+=q*ds;
    if(grad)grad_image[size_t(y)*N+x]+=s.g*ds;
    if(q<1e-6f||std::max({T.x,T.y,T.z})<=.002f)continue;
    V light=V{1.06f,.98f,.89f}*trans(s.za,s.zb)*(1.5f*pz)
            +V{.80f,.92f,1.05f}*trans(s.ya,s.yb)*(.85f*py)
            +V{.96f,.91f,.87f}*trans(s.fa,s.fb)*(.50f*pf)
            +V{.90f,.83f,.90f}*trans(s.xa,s.xb)*(.45f*px)
            +V{.055f,.065f,.09f}; // explicit low-energy ambient approximation
    float qa=std::max(0.f,s.a),qb=std::max(0.f,s.b);
    V ext=ea*qa+eb*qb,scatter=sa*qa+sb*qb;
    V alpha{-std::expm1(-sig*ext.x*ds),-std::expm1(-sig*ext.y*ds),-std::expm1(-sig*ext.z*ds)};
    V albedo{scatter.x/ext.x,scatter.y/ext.y,scatter.z/ext.z};
    color+=T*alpha*albedo*light;
    T=T*V{1-alpha.x,1-alpha.y,1-alpha.z};
   }
  }
  color+=bg*T;size_t i=(size_t(y)*N+x)*3;image[i]=uint8_t(display(color.x)*255+.5f);image[i+1]=uint8_t(display(color.y)*255+.5f);image[i+2]=uint8_t(display(color.z)*255+.5f);
 }
 std::ofstream f(argv[3],std::ios::binary);f<<"P6\n"<<N<<" "<<N<<"\n255\n";f.write((char*)image.data(),image.size());if(!f)throw std::runtime_error("output");
 if(project){std::ofstream c(argv[8],std::ios::binary);c.write((char*)column.data(),4*column.size());if(!c)throw std::runtime_error("column output");}
 if(grad){std::ofstream g(argv[9],std::ios::binary);g.write((char*)grad_image.data(),4*grad_image.size());if(!g)throw std::runtime_error("gradient output");}
 std::cout<<"bounds "<<vol.lo.x<<" "<<vol.lo.y<<" "<<vol.lo.z<<" to "<<vol.hi.x<<" "<<vol.hi.y<<" "<<vol.hi.z<<"\n";return 0;
}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
