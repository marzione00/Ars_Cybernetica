// Oscillators of the hexagonal game of life B2/S35, looked for in random soups with and without symmetry. Axial coordinates.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
typedef unsigned __int128 row;
#define N 128
static uint64_t seed;
static uint64_t rnd(void){uint64_t z=(seed+=0x9e3779b97f4a7c15ULL);z=(z^(z>>30))*0xbf58476d1ce4e5b9ULL;z=(z^(z>>27))*0x94d049bb133111ebULL;return z^(z>>31);}
static unsigned B=4,S=40; // masks
static void step(const row*a,row*b){
  static const row EDGE=((row)7)|((row)7<<125);
  for(int y=0;y<N;y++){
    if(y<3||y>=N-3){b[y]=0;continue;}
    row u=a[y-1],d=a[y+1],c=a[y];
    if(!(u|d|c)){b[y]=0;continue;}
    row n0=c<<1,n1=c>>1,n2=u,n3=d,n4=u>>1,n5=d<<1; // (x-1),(x+1),(y-1),(y+1),(x+1,y-1),(x-1,y+1)
    row s1=n0^n1^n2,c1=(n0&n1)|(n2&(n0^n1)),s2=n3^n4^n5,c2=(n3&n4)|(n5&(n3^n4));
    row b0=s1^s2,k=s1&s2,b1=c1^c2^k,b2=(c1&c2)|(k&(c1^c2)),out=0;
    for(int i=1;i<7;i++){unsigned w=((B>>i)&1)|(((S>>i)&1)<<1);if(!w)continue;
      row is=((i&1)?b0:~b0)&((i&2)?b1:~b1)&((i&4)?b2:~b2);out|=is&((w&1?~c:0)|(w&2?c:0));}
    b[y]=out&~EDGE;
  }
}
static int pop(const row*a){int s=0;for(int y=0;y<N;y++)s+=__builtin_popcountll((uint64_t)a[y])+__builtin_popcountll((uint64_t)(a[y]>>64));return s;}
static inline int get(const row*a,int x,int y){return (int)((a[y]>>x)&1);}
static void put(row*a,int q,int r){a[r+64]|=(row)1<<(q+64);}
static int best[4096];
int main(int argc,char**argv){
  seed=argc>1?strtoull(argv[1],0,10):1; double lasts=argc>2?atof(argv[2]):60; time_t t0=time(0); long tries=0;
  static row a[N],b[N],m[N],all[N];
  while(difftime(time(0),t0)<lasts){
    tries++;
    int kind=rnd()%8, R=3+rnd()%11; double dens=0.12+0.5*((rnd()>>11)*0x1p-53);
    memset(a,0,sizeof a);
    for(int q=-R;q<=R;q++)for(int r=-R;r<=R;r++){ if(abs(q+r)>R)continue; if((rnd()>>11)*0x1p-53>=dens*(kind==0?1:kind==3?0.3:kind==7?0.2:0.4))continue;
      int turns=kind==0||kind==4?1:kind==1||kind==5?2:kind==2||kind==6?3:6; int mir=kind>=4;
      int x=q,y=r; for(int k=0;k<6;k++){ if(k%(6/turns)==0){put(a,x,y); if(mir)put(a,y,x);} int nx=-y,ny=x+y;x=nx;y=ny; } }
    memcpy(m,a,sizeof a); int t=0,power=1,lam=0,found=0;
    while(t<4000){step(a,b);memcpy(a,b,sizeof a);t++;lam++;if(!memcmp(a,m,sizeof a)){found=1;break;}if(lam==power){memcpy(m,a,sizeof a);power*=2;lam=0;}}
    if(!found||!pop(a))continue;
    // the whole that is ever alive in a cycle
    int L=lam; if(L>3000)continue; memset(all,0,sizeof all);
    static row st[3001][N]; memcpy(st[0],a,sizeof a);
    for(int i=0;i<L;i++){for(int y=0;y<N;y++)all[y]|=st[i][y];step(st[i],st[i+1]);}
    static unsigned char seen[N][N]; memset(seen,0,sizeof seen);
    static int px[N*N],py[N*N];
    for(int y=0;y<N;y++)for(int x=0;x<N;x++)if(get(all,x,y)&&!seen[y][x]){
      int n=0,h=0,edge=0; px[n]=x;py[n++]=y;seen[y][x]=1;
      while(h<n){int cx=px[h],cy=py[h++]; if(cx<8||cy<8||cx>119||cy>119)edge=1;
        for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){if(abs(dx+dy)>2)continue;int X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=N||Y>=N||seen[Y][X]||!get(all,X,Y))continue;seen[Y][X]=1;px[n]=X;py[n++]=Y;}}
      if(edge)continue;
      int p; for(p=1;p<=L;p++){if(L%p)continue;int same=1;for(int i=0;i<n&&same;i++)if(get(st[0],px[i],py[i])!=get(st[p],px[i],py[i]))same=0;if(same)break;}
      if(p>4000)continue;
      int least=1<<30,at=0; for(int i=0;i<p;i++){int c=0;for(int k=0;k<n;k++)c+=get(st[i],px[k],py[k]);if(c<least){least=c;at=i;}}
      if(!best[p]||least<best[p]){best[p]=least; printf("%d %d %d ",p,least,kind); int x0=1<<30,y0=1<<30;for(int k=0;k<n;k++)if(get(st[at],px[k],py[k])){if(px[k]<x0)x0=px[k];if(py[k]<y0)y0=py[k];}
        for(int k=0;k<n;k++)if(get(st[at],px[k],py[k]))printf("%d,%d ",px[k]-x0,py[k]-y0);printf("\n");fflush(stdout);}
    }
  }
  fprintf(stderr,"prove %ld\n",tries);
}
