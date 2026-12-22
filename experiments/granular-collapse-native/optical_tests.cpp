#define main trace_cli
#include "grain_trace.cpp"
#undef main
#include <cassert>
int main(){
 BVH b;b.s.push_back({{0,0,0},{},{},{},1,1,0,false});b.init();
 auto h=b.cast({0,0,3},{0,0,-1});assert(h.id==0&&fabsf(h.t-2)<1e-6);
 assert(b.cast({0,0,3},{1,0,0}).id<0);
 assert(b.cast({0,0,3},{0,0,-1},1.9f).id<0);
 assert(b.cast({0,0,0},{0,0,1}).id==0);
 // Quaternion inverse rotation follows each material axis.
 Sphere s{{},{},{},{0,0,sqrtf(.5f)},.01f,sqrtf(.5f),7,false};
 V r=inverse_rotate({1,0,0},s);assert(fabsf(r.x)<1e-5&&fabsf(r.y+1)<1e-5);
 auto nm=micro_normal({0,0,1},s);assert(fabsf(length(nm)-1)<1e-6&&dot(nm,{0,0,1})>.99);
 for(float a:{.05f,.2f,1.f})for(float x:{.001f,.1f,.5f,1.f})assert(g1(x,a)>=0&&g1(x,a)<=1);
 std::cout<<"PASS ray hit, miss, max distance, inverse quaternion material coordinate, bounded shading normal, Smith visibility\n";
}
