#define main snow_cli
#include "snow.cpp"
#undef main
#include <cassert>
int main(){
 omp_set_num_threads(4);
 // Uniform vapor preserves its field in absence of attachment.
 Sim empty(15,7,Rules{});for(int i=0;i<empty.N;i++){empty.a[i]=0;empty.d[i]=.14;empty.b[i]=0;}
 for(int t=1;t<=12;t++)empty.step(t);
 for(double v:empty.d)assert(std::abs(v-.14)<1e-13);
 // Signed mass and monotonic attachment, finite nonnegative fields.
 Sim x(51,17,Rules{});auto initial=x.stats();auto previous=x.a;
 for(int t=1;t<=300;t++){
  x.step(t);
  for(int i=0;i<x.N;i++)assert(!(previous[i]&&!x.a[i]));
  previous=x.a;
 }
 auto end=x.stats();
 assert(end.min>=0);assert(std::abs(end.total-initial.total)<1e-8*initial.total);
 assert(end.count>initial.count);assert(end.ice>initial.ice);assert(end.vapor<initial.vapor);
 // Sixfold rotation of the axial lattice and z reflection.
 for(int z=0;z<x.nz;z++)for(int r=0;r<x.n;r++)for(int q=0;q<x.n;q++){
  int Q=q-x.n/2,R=r-x.n/2;
  int rot=x.id(-R+x.n/2,Q+R+x.n/2,z);
  int i=x.id(q,r,z),flip=x.id(q,r,x.nz-1-z);
  assert(x.a[i]==x.a[rot]);assert(x.a[i]==x.a[flip]);
  assert(std::abs(x.d[i]-x.d[rot])<1e-12);
 }
 // Repeat deterministic from identical initial values and parameters.
 Sim y(51,17,Rules{});for(int t=1;t<=300;t++)y.step(t);
 assert(y.a==x.a);assert(y.birth==x.birth);assert(y.d==x.d);assert(y.b==x.b);
 std::cout<<"PASS uniform, positivity, mass, monotonic growth, vapor transfer, 6fold/z symmetry, deterministic replay\n";
}
