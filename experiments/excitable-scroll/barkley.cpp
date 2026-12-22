#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cmath>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numbers>
#include <stdexcept>
#include <string>
#include <vector>
#include <omp.h>

#ifdef BARKLEY_SINGLE
using Real=float;
#else
using Real=double;
#endif

struct Params {
    int n=96, nz=96, twist=1;
    double length=40, duration=18, dt=.003, a=.55,b=.05,eps=.02,D=1;
    int snapshots=91;
    std::string mode="broken";
    std::filesystem::path out;
};
struct Mesh {
    Params p;
    size_t count;
    Real h, invh2;
    std::vector<Real> u,v, u1,v1;
    Mesh(Params x):p(x),count(static_cast<size_t>(p.n)*p.n*p.nz),
        h(static_cast<Real>(p.length/p.n)),invh2(1/(h*h)),
        u(count),v(count),u1(count),v1(count){}
    size_t idx(int x,int y,int z) const { return (static_cast<size_t>(z)*p.n+y)*p.n+x; }
    void init(){
        if(p.mode=="rest")return;
        for(int z=0;z<p.nz;z++){
            double theta=2*std::numbers::pi*p.twist*(z+.5)/p.nz;
            const double c=std::cos(theta),s=std::sin(theta);
            for(int y=0;y<p.n;y++)for(int x=0;x<p.n;x++){
                double X=(x+.5)*p.length/p.n-p.length/2,Y=(y+.5)*p.length/p.n-p.length/2;
                double xp=c*X+s*Y,yp=-s*X+c*Y;
                size_t i=idx(x,y,z);
                if(p.mode=="homogeneous"){u[i]=static_cast<Real>(.75);v[i]=static_cast<Real>(.1);}
                else if(p.mode=="disk"){u[i]=static_cast<Real>(.5*(1-std::tanh((std::hypot(X,Y)-3.)/.36)));v[i]=0;}
                else if(p.mode=="diffusion") {u[i]=.5f+.2f*std::cos(std::numbers::pi*(x+.5)/p.n);v[i]=0;}
                else if(p.mode=="broken"||p.mode=="broken-diffusion"){
                    // Smooth planar broken front. An unexcited but refractory
                    // lower half prevents one end of the pulse propagating.
                    // Only the initial condition has twist; no imposed flow.
                    double front=.5*(1-std::tanh(xp/.36));
                    double half=.5*(1+std::tanh(yp/.36));
                    u[i]=static_cast<Real>(front*half);
                    v[i]=static_cast<Real>(.55*(1-half));
                } else throw std::invalid_argument("unknown initial mode");
            }
        }
    }
    void stage(const std::vector<Real>& U,const std::vector<Real>& V,
               std::vector<Real>& outU,std::vector<Real>& outV,Real dt,bool combine){
        int n=p.n,nz=p.nz;
        Real inva=1/static_cast<Real>(p.a),bb=static_cast<Real>(p.b),
              inve=1/static_cast<Real>(p.eps),diff=static_cast<Real>(p.D)*invh2;
        const bool reaction=p.mode!="diffusion"&&p.mode!="broken-diffusion";
        #pragma omp parallel for collapse(2) schedule(static)
        for(int z=0;z<nz;z++)for(int y=0;y<n;y++){
            size_t row=idx(0,y,z),ym=idx(0,std::max(0,y-1),z),yp=idx(0,std::min(n-1,y+1),z);
            size_t zm=idx(0,y,(z+nz-1)%nz),zp=idx(0,y,(z+1)%nz);
#ifdef BARKLEY_ISOTROPIC
            size_t ymzm=idx(0,std::max(0,y-1),(z+nz-1)%nz),ymzp=idx(0,std::max(0,y-1),(z+1)%nz);
            size_t ypzm=idx(0,std::min(n-1,y+1),(z+nz-1)%nz),ypzp=idx(0,std::min(n-1,y+1),(z+1)%nz);
#endif
            #pragma omp simd
            for(int x=0;x<n;x++){
                size_t i=row+x;
                const Real q=U[i],r=V[i];
                int xm=std::max(0,x-1),xp=std::min(n-1,x+1);
                const Real axial=(U[row+xm]-q)+(U[row+xp]-q)
                    +(U[ym+x]-q)+(U[yp+x]-q)+(U[zm+x]-q)+(U[zp+x]-q);
#ifdef BARKLEY_ISOTROPIC
                const Real diagonal=(U[ym+xm]-q)+(U[ym+xp]-q)+(U[yp+xm]-q)+(U[yp+xp]-q)
                    +(U[zm+xm]-q)+(U[zm+xp]-q)+(U[zp+xm]-q)+(U[zp+xp]-q)
                    +(U[ymzm+x]-q)+(U[ymzp+x]-q)+(U[ypzm+x]-q)+(U[ypzp+x]-q);
                const Real lap=axial/3+diagonal/6;
#else
                const Real lap=axial;
#endif
                const Real f=diff*lap+(reaction?inve*q*(1-q)*(q-(r+bb)*inva):0.f);
                const Real g=reaction?q-r:0.f;
                const Real next=q+dt*f,nextv=r+dt*g;
                if(combine){outU[i]=.5f*(outU[i]+next);outV[i]=.5f*(outV[i]+nextv);}
                else{outU[i]=next;outV[i]=nextv;}
            }
        }
    }
    void step(Real dt){stage(u,v,u1,v1,dt,false);stage(u1,v1,u,v,dt,true);}
    void write(int k,double t,std::ofstream &stats){
        auto [umin,umax]=std::minmax_element(u.begin(),u.end());
        auto [vmin,vmax]=std::minmax_element(v.begin(),v.end());
        double sum=0,s2=0,rec=0;
        size_t active=0;
        for(size_t i=0;i<count;i++){
            if(!std::isfinite(u[i])||!std::isfinite(v[i]))throw std::runtime_error("nonfinite field");
            sum+=u[i];s2+=static_cast<double>(u[i])*u[i];rec+=v[i];
            active+=u[i]>.5f;
        }
        if(*umin<-.000001f||*umax>1.000001f||*vmin<-.000001f||*vmax>1.000001f)
            throw std::runtime_error("invariant [0,1] failed");
        stats<<k<<","<<std::setprecision(12)<<t<<","<<*umin<<","<<*umax<<","<<*vmin<<","<<*vmax<<","<<sum/count<<","<<s2/count<<","<<rec/count<<","<<static_cast<double>(active)/count<<"\n";
        stats.flush();
        char name[64];std::snprintf(name,sizeof(name),"state-%04d.f32",k);
        std::ofstream file(p.out/name,std::ios::binary);
        // Quantize only for offline visualization, never at integration boundaries.
        std::vector<float> output(count);
        std::transform(u.begin(),u.end(),output.begin(),[](Real x){return static_cast<float>(x);});
        file.write(reinterpret_cast<const char*>(output.data()),static_cast<std::streamsize>(count*sizeof(float)));
        std::transform(v.begin(),v.end(),output.begin(),[](Real x){return static_cast<float>(x);});
        file.write(reinterpret_cast<const char*>(output.data()),static_cast<std::streamsize>(count*sizeof(float)));
        if(!file)throw std::runtime_error("state write failed");
        std::cout<<"state "<<k<<" / "<<p.snapshots-1<<" t="<<t<<" active="<<static_cast<double>(active)/count<<"\n"<<std::flush;
    }
};

int main(int argc,char** argv){
    try{
        // N NZ twist duration max_dt snapshots mode out [D a b eps]
        if(argc!=9&&argc!=13)throw std::invalid_argument("usage N NZ twist duration max_dt snapshots mode out [D a b eps]");
        Params p;
        p.n=std::stoi(argv[1]);p.nz=std::stoi(argv[2]);p.twist=std::stoi(argv[3]);
        p.duration=std::stod(argv[4]);p.dt=std::stod(argv[5]);p.snapshots=std::stoi(argv[6]);
        p.mode=argv[7];p.out=argv[8];
        if(argc==13){p.D=std::stod(argv[9]);p.a=std::stod(argv[10]);p.b=std::stod(argv[11]);p.eps=std::stod(argv[12]);}
        if(p.n<8||p.n>192||p.nz<1||p.nz>192||(p.twist < -4||p.twist > 4)||p.snapshots<2||p.snapshots>241||
           !(p.duration>0&&p.duration<=100&&p.dt>0&&p.a>0&&p.b>=0&&p.eps>0&&p.D>=0)||
           !std::isfinite(p.duration+p.dt+p.a+p.b+p.eps+p.D))throw std::invalid_argument("invalid parameters");
        if(p.mode!="broken"&&p.mode!="broken-diffusion"&&p.mode!="diffusion"&&p.mode!="rest"&&p.mode!="homogeneous"&&p.mode!="disk")throw std::invalid_argument("unknown initial mode");
        double h=p.length/p.n;
        double bound=p.dt*(6*p.D/(h*h)+((p.mode=="diffusion"||p.mode=="broken-diffusion")?0:std::max(1.,(1+p.b)/p.a)/p.eps));
        if(bound>.90||p.dt>1)throw std::invalid_argument("unsafe positivity step bound");
        int outputSnapshots=p.snapshots;
#ifdef BARKLEY_EARLY
        if(p.duration!=5||p.snapshots!=26)throw std::invalid_argument("early witness requires duration=5 and 26 base samples");
        outputSnapshots=81; // 15 four-way intervals + 10 two-way intervals + initial.
#endif
        if(static_cast<uint64_t>(p.n)*p.n*p.nz*outputSnapshots*8>2400000000ULL)throw std::invalid_argument("output exceeds 2.4 GB witness cap");
        std::filesystem::create_directories(p.out);
        std::ofstream meta(p.out/"parameters.json");
        meta<<std::setprecision(17)<<"{\"n\":"<<p.n<<",\"nz\":"<<p.nz<<",\"length\":"<<p.length<<",\"twist\":"<<p.twist<<",\"duration\":"<<p.duration<<",\"dt_max\":"<<p.dt<<",\"snapshots\":"<<outputSnapshots<<",\"mode\":\""<<p.mode<<"\",\"a\":"<<p.a<<",\"b\":"<<p.b<<",\"epsilon\":"<<p.eps<<",\"D\":"<<p.D<<",\"step_bound\":"<<bound<<"}\n";
        meta.close();
        std::ofstream stats(p.out/"stats.csv");
        stats<<"frame,time,u_min,u_max,v_min,v_max,u_mean,u2_mean,v_mean,active_fraction\n";
        auto start=std::chrono::steady_clock::now();
        Mesh mesh(p);mesh.init();
        mesh.write(0,0,stats);
        double gap=p.duration/(p.snapshots-1);
        // Equal substeps per output interval, exact output times.
        double required=std::ceil(gap/p.dt);
        if(!std::isfinite(required)||required*(p.snapshots-1)>1000000)throw std::invalid_argument("substep count exceeds witness cap");
        int sub=std::max(1,static_cast<int>(required));
        Real dt=static_cast<Real>(gap/sub);
#ifdef BARKLEY_EARLY
        int outputIndex=0;
        for(int k=1;k<p.snapshots;k++){
            int parts=k<=15?4:2;
            int nextPart=1;
            for(int j=1;j<=sub;j++){
                mesh.step(dt);
                if(j==(nextPart*sub)/parts){
                    mesh.write(++outputIndex,(k-1)*gap+j*(gap/sub),stats);
                    ++nextPart;
                }
            }
        }
        if(outputIndex+1!=outputSnapshots)throw std::runtime_error("early sampling count");
#else
        for(int k=1;k<p.snapshots;k++){
            for(int j=0;j<sub;j++)mesh.step(dt);
            mesh.write(k,k*gap,stats);
        }
#endif
        std::ofstream timing(p.out/"timing.json");
#ifdef BARKLEY_ISOTROPIC
        constexpr int stencil=19;
#else
        constexpr int stencil=7;
#endif
        timing<<std::setprecision(12)<<"{\"seconds\":"<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<",\"substeps_per_interval\":"<<sub<<",\"dt_actual\":"<<dt<<",\"steps\":"<<sub*(p.snapshots-1)<<",\"threads\":"<<omp_get_max_threads()<<",\"stencil\":"<<stencil<<",\"precision_bits\":"<<8*sizeof(Real)<<",\"array_bytes\":"<<mesh.count*4*sizeof(Real)<<"}\n";
    }catch(const std::exception& e){std::cerr<<e.what()<<"\n";return 2;}
}
