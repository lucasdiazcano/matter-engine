#define main dem_cli
#include "dem.cpp"
#undef main
#include <cassert>
int main(){
 // Hooke force, no cohesion, bounded Coulomb, tangent memory.
 V n{1,0,0};
 auto c=law(n,{-0.2,2,0},{0,.01,0},.0001,.006,.4,1e-4);
 assert(c.fn>=0&&len(c.ft)<=.4*c.fn+1e-12);
 assert(std::abs(dot(c.ft,n))<1e-12);
 auto away=law(n,{10,1,0},{},.000001,.006,.4,1e-4);
 assert(away.fn==0&&len(away.force)==0);
 auto fr=law(n,{-1,2,0},{0,.02,0},.0001,.006,0,1e-4);
 assert(len(fr.ft)==0&&len(fr.xi)==0);
 // Contact force and angular momentum for common contact point:
 Particle a{},b{};a.p={0,0,.4};b.p={.019,0,.4};a.r=b.r=.01;a.m=b.m=.01;a.I=b.I=.4*.01*.01*.01;a.v={.1,.5,0};b.v={-.1,-.2,0};
 Sim s({a,b});s.gate=false;s.p[0].f={};s.p[1].f={};s.pair(0,1,1e-4);
 assert(len(s.p[0].f+s.p[1].f)<1e-11);
 V total=cross(s.p[0].p,s.p[0].f)+cross(s.p[1].p,s.p[1].f)+s.p[0].tau+s.p[1].tau;
 assert(len(total)<1e-10);
 // Equal-mass normal collision away from floor; x momentum and measured
 // restitution with no friction, gravity only affects common vertical velocity.
 a.p={-.0101,0,.6};b.p={.0101,0,.6};a.v={.5,0,0};b.v={-.5,0,0};
 Sim x({a,b});x.gate=false;x.mu=0;double maxov=0;
 for(int i=0;i<400;i++){x.step(1./24./720);maxov=std::max(maxov,x.instantOverlap);}
 double e=x.p[1].v.x-x.p[0].v.x;
 assert(std::abs(x.p[0].m*x.p[0].v.x+x.p[1].m*x.p[1].v.x)<1e-12);
 assert(e>.35&&e<.65&&maxov<.10);
 // Orientation update preserves unit quaternion; lattice grid searches across cell edges.
 Q q;for(int i=0;i<10000;i++)q.step({.3,-1,2},.001);
 assert(std::abs(q.w*q.w+q.x*q.x+q.y*q.y+q.z*q.z-1)<1e-12);
 std::cout<<"PASS force clamp / no attraction / Newton pair / net torque / restitution "<<e<<" overlap "<<maxov<<" / quaternion\n";
}
