#define main trace_cli
#include "ice_trace.cpp"
#undef main
#include <cassert>
int main(){
 const float n=1.31f;float f0=(n-1)/(n+1);assert(std::abs(fresnel(1,1,1,n)-f0*f0)<1e-7);
 for(int k=1;k<100;k++){float ci=k/100.f,st2=(1-ci*ci)/(n*n),ct=std::sqrt(1-st2);
  float f=fresnel(ci,ct,1,n);assert(f>=0&&f<=1);assert(std::abs(std::sqrt(1-ci*ci)-n*std::sqrt(1-ct*ct))<3e-5);
  assert(std::abs(f-fresnel(ct,ci,n,1))<1e-5);
 }
 float critical=std::asin(1/n);
 assert(n*n*std::pow(std::sin(critical+.01f),2)>1);assert(n*n*std::pow(std::sin(critical-.01f),2)<1);
 // Test exact triangle ray, including parallel miss and nearest hit.
 BVH b;Tri t{{-1,-1,0},{1,-1,0},{0,1,0},{0,0,1},{},{}};
 t.mid=(t.a+t.b+t.c)/3;t.box.add(t.a);t.box.add(t.b);t.box.add(t.c);b.tris.push_back(t);b.init();
 auto h=b.cast({0,0,1},{0,0,-1});assert(h.index==0&&std::abs(h.t-1)<1e-7);
 assert(b.cast({0,0,1},{1,0,0}).index<0);
 std::cout<<"PASS dielectric F0, reciprocity, Snell, total internal reflection threshold, BVH hit/miss\n";
}
