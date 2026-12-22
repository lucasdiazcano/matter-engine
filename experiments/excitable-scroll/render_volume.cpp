// CPU optical diagnostic: actual Barkley fields, simple single-scatter/
// emissive transfer with Beer–Lambert extinction. Colours are illustrative.
#include <algorithm>
#include <array>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdint>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
#include <omp.h>

struct Vec{float x,y,z;Vec operator+(Vec b)const{return{x+b.x,y+b.y,z+b.z};}Vec operator-(Vec b)const{return{x-b.x,y-b.y,z-b.z};}Vec operator*(float a)const{return{x*a,y*a,z*a};}};
float dot(Vec a,Vec b){return a.x*b.x+a.y*b.y+a.z*b.z;}
Vec cross(Vec a,Vec b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
Vec norm(Vec a){return a*(1/std::sqrt(dot(a,a)));}
float smooth(float a,float b,float x){float v=std::clamp((x-a)/(b-a),0.f,1.f);return v*v*(3-2*v);}
float srgb(float x){x=std::clamp(x,0.f,1.f);return x<.0031308f?12.92f*x:1.055f*std::pow(x,1/2.4f)-.055f;}
struct Grid{
    int n;
    float weightU=8,weightV=1.8f,a=.55f,b=.05f,eps=.02f;
    std::vector<float> u,v,tauZ,tauX;
    explicit Grid(int n_):n(n_),u(static_cast<size_t>(n)*n*n),v(u.size()),tauZ(u.size()),tauX(u.size()){}
    size_t idx(int x,int y,int z)const{return(static_cast<size_t>(z)*n+y)*n+x;}
    void read(const std::filesystem::path&p){
        std::ifstream f(p,std::ios::binary);auto bytes=static_cast<std::streamsize>(u.size()*sizeof(float));
        f.read(reinterpret_cast<char*>(u.data()),bytes);f.read(reinterpret_cast<char*>(v.data()),bytes);
        if(!f||f.peek()!=EOF)throw std::runtime_error("bad state length");
        for(size_t i=0;i<u.size();i++)if(!(u[i]>=-1e-6f&&u[i]<=1.000001f&&v[i]>=-1e-6f&&v[i]<=1.000001f))throw std::runtime_error("bad field");
        // Directional top and side light optical depths, cell-centred
        // midpoint quadrature, with exactly the same transfer coefficients.
        float h=2.f/n;
        #pragma omp parallel for collapse(2)
        for(int y=0;y<n;y++)for(int x=0;x<n;x++){
            float sum=0;
            for(int z=n-1;z>=0;z--){auto i=idx(x,y,z);float ext=(weightU*u[i]+weightV*v[i])*h;tauZ[i]=sum+.5f*ext;sum+=ext;}
        }
        #pragma omp parallel for collapse(2)
        for(int z=0;z<n;z++)for(int y=0;y<n;y++){
            float sum=0;
            for(int x=n-1;x>=0;x--){auto i=idx(x,y,z);float ext=(weightU*u[i]+weightV*v[i])*h;tauX[i]=sum+.5f*ext;sum+=ext;}
        }
    }
    std::array<float,4> sample(Vec p)const{
        float X=std::clamp((p.x+1)*.5f*n-.5f,0.f,n-1.f),Y=std::clamp((p.y+1)*.5f*n-.5f,0.f,n-1.f),Z=std::clamp((p.z+1)*.5f*n-.5f,0.f,n-1.f);
        int x=std::min(static_cast<int>(X),n-2),y=std::min(static_cast<int>(Y),n-2),z=std::min(static_cast<int>(Z),n-2);
        float fx=X-x,fy=Y-y,fz=Z-z;
        std::array<float,4> acc={0,0,0,0};
        for(int dz=0;dz<2;dz++)for(int dy=0;dy<2;dy++)for(int dx=0;dx<2;dx++){
            auto i=idx(x+dx,y+dy,z+dz);float w=(dx?fx:1-fx)*(dy?fy:1-fy)*(dz?fz:1-fz);
            acc[0]+=w*u[i];acc[1]+=w*v[i];acc[2]+=w*tauZ[i];acc[3]+=w*tauX[i];
        }
        return acc;
    }
};
bool raybox(Vec o,Vec d,float &lo,float &hi){
    lo=-100;hi=100;
    for(auto [a,b]:{std::pair{o.x,d.x},std::pair{o.y,d.y},std::pair{o.z,d.z}}){
        if(std::abs(b)<1e-8f){if(std::abs(a)>1)return false;continue;}
        float s=(-1-a)/b,t=(1-a)/b;
        lo=std::max(lo,std::min(s,t));hi=std::min(hi,std::max(s,t));
    }
    return hi>lo;
}
std::vector<uint8_t> render(const Grid&g,int size,int type,float dsFactor){
    std::vector<uint8_t> pix(static_cast<size_t>(size)*size*3);
    Vec eye=norm({4.8f,-5.5f,3.7f});Vec ray=eye*(-1);
    Vec right=norm(cross(ray,{0,0,1}));Vec up=cross(right,ray);
    float scale=3.6f,ds=2.f/g.n*dsFactor;
    #pragma omp parallel for schedule(static)
    for(int y=0;y<size;y++)for(int x=0;x<size;x++){
        float sx=((x+.5f)/size-.5f)*scale,sy=(.5f-(y+.5f)/size)*scale;
        Vec o=eye*4+right*sx+up*sy; float lo,hi;
        float rad=(sx*sx+sy*sy)/(scale*scale);
        Vec bg={.009f+.008f*std::exp(-4*rad),.016f+.009f*std::exp(-4*rad),.027f+.018f*std::exp(-4*rad)};
        Vec c={0,0,0};float T=1;
        if(raybox(o,ray,lo,hi)){
            // Fixed sample positions (no temporal stochastic noise).
            int steps=std::max(1,static_cast<int>(std::ceil((hi-lo)/ds)));
            float h=(hi-lo)/steps;
            for(int k=0;k<steps;k++){
                auto f=g.sample(o+ray*(lo+(k+.5f)*h));
                float a=std::max(0.f,f[0])*g.weightU,b=std::max(0.f,f[1])*g.weightV,ext=a+b;
                if(ext<1e-7f)continue;
                float alpha=-std::expm1(-ext*h);
                // Diagnostic light colours, not measured BZ pigment spectra.
                Vec warm=type>=2?Vec{.90f,.52f,.19f}:Vec{.92f,.65f,.34f},cool=type>=2?Vec{.04f,.29f,.85f}:Vec{.075f,.33f,.78f};
                Vec color=(warm*a+cool*b)*(1/ext);
                float illum=type==0?1.f:(.19f+.80f*std::exp(-f[2])+.42f*std::exp(-f[3]));
                // A small illustrative excitation emissive component avoids
                // black cores but does not invent extra physical density.
                float excitation=a/ext;
                Vec source=color*(illum+.08f*excitation);
                if(type>=3){
                    // Map positive activation rate to illustrative emission.
                    // It is the reaction term, not velocity or actual light
                    // yield; no art-generated high-frequency detail.
                    float reaction=std::max(0.f,f[0]*(1-f[0])*(f[0]-(f[1]+g.b)/g.a)/g.eps);
                    Vec emission={.42f,.76f,1.f};
                    source=color*((type==4?.23f:.57f)*illum)+emission*((type==4?.72f:.24f)*reaction/ext);
                }
                c=c+source*(T*alpha);T*=1-alpha;
                if(T<.002f)break;
            }
        }
        c=c+bg*T;
        // One fixed display transform, no dynamic normalization or bloom.
        size_t i=(static_cast<size_t>(y)*size+x)*3;
        for(int ch=0;ch<3;ch++){
            float v=ch==0?c.x:ch==1?c.y:c.z;
            if(type==4)v=-std::expm1(-1.65f*v);
            pix[i+ch]=static_cast<uint8_t>(std::lround(255*srgb(v)));
        }
    }
    return pix;
}
int main(int argc,char**argv){
    try{
        if(argc!=7&&argc!=8&&argc!=11)throw std::invalid_argument("usage N SIZE source out type step [one frame|-1] [a b eps]");
        int n=std::stoi(argv[1]),size=std::stoi(argv[2]),type=std::stoi(argv[5]);
        float step=std::stof(argv[6]);int only=argc>=8?std::stoi(argv[7]):-1;
        if(n<8||n>192||size<64||size>960||type<0||type>4||!(step>=.35f&&step<=2.f))throw std::invalid_argument("bad options");
        std::filesystem::path src=argv[3],out=argv[4];std::filesystem::create_directories(out);Grid grid(n);if(argc==11){grid.a=std::stof(argv[8]);grid.b=std::stof(argv[9]);grid.eps=std::stof(argv[10]);if(!(grid.a>0&&grid.b>=0&&grid.eps>0&&std::isfinite(grid.a+grid.b+grid.eps)))throw std::invalid_argument("bad reaction parameters");}if(type==2){grid.weightU=6.5f;grid.weightV=.60f;}if(type==3){grid.weightU=4.5f;grid.weightV=.45f;}if(type==4){grid.weightU=3.2f;grid.weightV=.32f;}
        auto start=std::chrono::steady_clock::now();
        for(int k=0;k<241;k++){
            if(only>=0&&k!=only)continue;
            char name[48];std::snprintf(name,sizeof(name),"state-%04d.f32",k);
            if(!std::filesystem::exists(src/name)){if(only>=0)throw std::runtime_error("missing state");break;}
            grid.read(src/name);auto pix=render(grid,size,type,step);
            std::snprintf(name,sizeof(name),"volume-%04d.ppm",k);
            std::ofstream f(out/name,std::ios::binary);f<<"P6\n"<<size<<" "<<size<<"\n255\n";f.write(reinterpret_cast<char*>(pix.data()),pix.size());
            if(!f)throw std::runtime_error("image write failed");
            std::cout<<"frame "<<k<<" sec "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<"\n"<<std::flush;
        }
    }catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 2;}
}
