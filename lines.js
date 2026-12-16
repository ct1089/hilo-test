/* Finds small print in a photo, on the person's own device, and makes it easy to read:
   1. find: groups of letter-sized marks that stand together, with their size and light or dark letters
   2. upright: how the group is turned
   3. cut: the group alone, upright, dark letters on white
   4. straight: its lines, pulled straight and laid under each other.
   No words are read here. That happens in photo.js. */
(function(){
"use strict";
/* Softens a grey picture. Done here, because Safari cannot do it on a canvas. */
function soften(g,W,H,s){
  var r=Math.ceil(s*2.5),k=[],t=0,i,x,y,j,v,o=new Float32Array(g.length),e;
  for(i=-r;i<=r;i++){k.push(Math.exp(-i*i/(2*s*s)));t+=k[i+r]}for(i=0;i<k.length;i++)k[i]/=t;
  for(y=0;y<H;y++)for(x=0,e=y*W;x<W;x++){v=0;for(j=-r;j<=r;j++)v+=k[j+r]*g[e+(x+j<0?0:x+j>=W?W-1:x+j)];o[e+x]=v}
  for(y=0;y<H;y++)for(x=0;x<W;x++){v=0;for(j=-r;j<=r;j++)v+=k[j+r]*o[(y+j<0?0:y+j>=H?H-1:y+j)*W+x];g[y*W+x]=v}
  return g;
}
function grey(src,size){
  var w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,k=Math.min(2.5,size/Math.max(w,h)),W=Math.round(w*k),H=Math.round(h*k),c=document.createElement("canvas");
  c.width=W;c.height=H;var x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(src,0,0,W,H);
  var d=x.getImageData(0,0,W,H).data,g=new Float32Array(W*H),i;for(i=0;i<g.length;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  return{g:g,W:W,H:H,k:k};
}
/* Sum over any rectangle, quickly. */
function sums(g,W,H,sq){var I=new Float64Array((W+1)*(H+1)),x,y,r,v;for(y=0;y<H;y++){r=0;for(x=0;x<W;x++){v=g[y*W+x];r+=sq?v*v:v;I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+r}}return I}
function marks(p,pol,lev){
  var g=p.g,W=p.W,H=p.H,n=W*H,m=new Uint8Array(n),q=p.q,x,y,i,out=[],st=new Int32Array(n);
  for(i=0;i<n;i++)if(q[i]*pol>p.t[i]&&q[i]*pol>lev)m[i]=1;
  for(i=0;i<n;i++)if(m[i]===1){
    var s=0,a=0,x0=W,x1=0,y0=H,y1=0,sum=0,sx=0,sy=0,sxx=0,syy=0,sxy=0;st[s++]=i;m[i]=2;
    while(s){var j=st[--s];x=j%W;y=(j-x)/W;a++;sum+=q[j]*pol;sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++){var X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&m[Y*W+X]===1){m[Y*W+X]=2;st[s++]=Y*W+X}}}
    var w=x1-x0+1,h=y1-y0+1,big=Math.max(w,h);
    if(big>=6&&big<=70&&a>=10&&a<w*h*.9+6&&Math.min(w,h)>=2&&x0>0&&y0>0&&x1<W-1&&y1<H-1){var vx=sxx/a-sx*sx/a/a,vy=syy/a-sy*sy/a/a,vz=sxy/a-sx*sy/a/a,q1=Math.sqrt((vx-vy)*(vx-vy)+4*vz*vz),long=Math.sqrt((vx+vy+q1+.2)/(vx+vy-q1+.2));out.push({vx:vx,vy:vy,vz:vz,long:long,x:sx/a,y:sy/a,w:w,h:h,s:big,a:a,c:sum/a,x0:x0,y0:y0,x1:x1,y1:y1})}
  }
  return out;
}
function groups(L,W){
  var cell=40,grid={},up=L.map(function(_,i){return i}),i;
  function root(i){while(up[i]!==i)i=up[i]=up[up[i]];return i}
  L.forEach(function(a,i){var k=(a.x/cell|0)+","+(a.y/cell|0);(grid[k]=grid[k]||[]).push(i)});
  L.forEach(function(a,i){
    var r=a.s*2.2,R=Math.ceil(r/cell),cx=a.x/cell|0,cy=a.y/cell|0,X,Y;
    for(X=cx-R;X<=cx+R;X++)for(Y=cy-R;Y<=cy+R;Y++)(grid[X+","+Y]||[]).forEach(function(j){
      if(j===i)return;var b=L[j],q=a.s/b.s,c=a.c/b.c,d=Math.hypot(a.x-b.x,a.y-b.y);
      if(b.s<=a.s&&q<2.3&&c<1.8&&c>.55&&d<r)up[root(i)]=root(j);
    });
  });
  var G={};L.forEach(function(a,i){var r=root(i);(G[r]=G[r]||[]).push(a)});
  return Object.keys(G).map(function(k){return G[k]}).filter(function(l){return l.length>=6});
}
/* The angle at which the marks stand in the clearest lines. */
function angle(l){
  var z=l.filter(function(a){return a.long<5});if(z.length>5)l=z;
  var s=l.map(function(a){return a.s}).sort(function(a,b){return a-b}),big=s[s.length*.6|0],bin=Math.max(1,big/6),cx=0,cy=0,n=l.length;
  l.forEach(function(a){cx+=a.x/n;cy+=a.y/n});
  function test(a){
    var sn=Math.sin(a*Math.PI/180),cs=Math.cos(a*Math.PI/180),N={},v=0,t=0;
    /* the top and bottom edge of each mark */
    l.forEach(function(b){var y=((b.y-cy)*cs-(b.x-cx)*sn),e=(Math.abs(b.h*cs)+Math.abs(b.w*sn))/2;[y-e,y+e].forEach(function(z){z=z/bin;var f=Math.floor(z),r=z-f;N[f]=(N[f]||0)+1-r;N[f+1]=(N[f+1]||0)+r;t++})});
    for(var k in N)v+=N[k]*N[k];return v/t;
  }
  /* Letters stand closest to the letters of their own word: that gives the rough direction. */
  var dir=new Float64Array(60),best=0,top=0,sum=0,c=0,a,v,i,j;
  l.forEach(function(p){var near=[];l.forEach(function(q){if(q!==p){var d=Math.hypot(p.x-q.x,p.y-q.y);if(d<p.s*2.5)near.push([d,q])}});near.sort(function(a,b){return a[0]-b[0]});near.slice(0,2).forEach(function(z){var t=Math.atan2(z[1].y-p.y,z[1].x-p.x)*180/Math.PI;t=(t+360+90)%180;dir[Math.round(t/3)%60]++})});
  for(a=-90;a<90;a+=3){j=Math.round((a+90)/3);v=0;for(i=-4;i<=4;i++)v+=dir[(j+i+60)%60]*(5-Math.abs(i));var w=test(a);sum+=w;c++;v*=w*w;if(v>top){top=v;best=a}}
  top=0;
  var mid=best;for(a=mid-3;a<=mid+3;a+=.5){v=test(a);if(v>top){top=v;best=a}}
  return{a:best,clear:top/(sum/c)};
}
function find(src){
  var p=grey(src,1900),W=p.W,H=p.H,n=W*H,i,x,y;
  if(p.k>1.2)soften(p.g,W,H,.8);
  var r=22,I=sums(p.g,W,H),J=sums(p.g,W,H,1);p.q=new Float32Array(n);p.t=new Float32Array(n);
  for(y=0;y<H;y++)for(x=0;x<W;x++){
    var a=Math.max(0,x-r),b=Math.min(W,x+r+1),t=Math.max(0,y-r),u=Math.min(H,y+r+1),A=(b-a)*(u-t),o=W+1,
    m=(I[u*o+b]-I[t*o+b]-I[u*o+a]+I[t*o+a])/A,v=(J[u*o+b]-J[t*o+b]-J[u*o+a]+J[t*o+a])/A-m*m;
    i=y*W+x;p.q[i]=p.g[i]-m;p.t[i]=Math.max(9,.75*Math.sqrt(Math.max(0,v)));
  }
  var out=[];
  [[-1,0],[1,0],[-1,28],[1,28]].forEach(function(o){var pol=o[0];
    groups(marks(p,pol,o[1]),W).forEach(function(l){
      var g=angle(l),n=l.length,s,c=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,q=g.a*Math.PI/180,cs=Math.cos(q),sn=Math.sin(q);
      l.forEach(function(a){c+=a.c/n;var X=a.x*cs+a.y*sn,Y=a.y*cs-a.x*sn,e=a.s/2;x0=Math.min(x0,X-e);x1=Math.max(x1,X+e);y0=Math.min(y0,Y-e);y1=Math.max(y1,Y+e)});
      s=l.map(function(a){return Math.abs(a.h*cs)+Math.abs(a.w*sn)>0?Math.min(a.s,Math.abs(a.h*cs)+Math.abs(a.w*sn)):a.s}).sort(function(a,b){return a-b});
      var X=(x0+x1)/2,Y=(y0+y1)/2;
      out.push({l:l,k:p.k,n:n,a:g.a,clear:g.clear,c:c,pol:pol,h:s[s.length*.6|0]/p.k,x:(X*cs-Y*sn)/p.k,y:(X*sn+Y*cs)/p.k,w:(x1-x0)/p.k,t:(y1-y0)/p.k,score:Math.sqrt(Math.min(n,120))*Math.pow(c,1.5)/30*Math.min(1,g.clear-.7)});
    });
  });
  out.sort(function(a,b){return b.score-a.score});
  /* The same place found twice counts once. */
  return out.filter(function(a,i){return!out.slice(0,i).some(function(b){return b.pol===a.pol&&Math.abs(a.x-b.x)<b.w*.3&&Math.abs(a.y-b.y)<b.w*.3&&Math.abs(a.x-b.x)+Math.abs(a.y-b.y)<(b.w+b.t)*.25&&a.w*a.t>b.w*b.t*.5&&a.w*a.t<b.w*b.t*2})});
}
/* Cuts one block out of the photo: upright, letters about T high, dark on white. */
function cut(src,b,turn,T,o){
  o=o||{};var k=T/b.h,W=b.w*k+T*(o.mx||6),H=b.t*k+T*(o.my||3),A=W*H,lim=1.6e6,c=document.createElement("canvas");
  if(A>lim){var f=Math.sqrt(lim/A);k*=f;W*=f;H*=f;T*=f}if(k>4){k=4;W=b.w*k+6*T;H=b.t*k+3*T}
  W=c.width=Math.round(W);H=c.height=Math.round(H);
  var x=c.getContext("2d",{willReadFrequently:true});x.fillStyle=b.pol<0?"#ddd":"#333";x.fillRect(0,0,W,H);
  x.translate(W/2,H/2);x.rotate(-(b.a+turn)*Math.PI/180);x.scale(k,k);x.translate(-b.x,-b.y);x.imageSmoothingQuality="high";x.drawImage(src,0,0);x.setTransform(1,0,0,1,0,0);
  var im=x.getImageData(0,0,W,H),d=im.data,n=W*H,g=new Float32Array(n),i,X,Y,soft=o.soft==null?Math.max(.7,k*.6):o.soft;
  for(i=0;i<n;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  if(soft)soften(g,W,H,soft);
  var I=new Float64Array((W+1)*(H+1)),r=Math.round(T*(o.r||1.4)),O=W+1,q;
  for(Y=0;Y<H;Y++){q=0;for(X=0;X<W;X++){q+=g[Y*W+X];I[(Y+1)*O+X+1]=I[Y*O+X+1]+q}}
  var lo=(o.lo==null?.1:o.lo)*b.c,hi=(o.hi||1)*b.c;
  for(Y=0;Y<H;Y++)for(X=0;X<W;X++){
    var a=Math.max(0,X-r),e=Math.min(W,X+r+1),t=Math.max(0,Y-r),u=Math.min(H,Y+r+1);i=Y*W+X;
    q=(g[i]-(I[u*O+e]-I[t*O+e]-I[u*O+a]+I[t*O+a])/((e-a)*(u-t)))*b.pol;
    q=255*(1-(q-lo)/(hi-lo));d[i*4]=d[i*4+1]=d[i*4+2]=q<0?0:q>255?255:q;
  }
  x.putImageData(im,0,0);c.T=T;return c;
}
/* Puts marks into lines, from left to right. T is the letter height. */
function chain(L,T,quick){
  L.sort(function(a,b){return a.x-b.x});
  /* Chain: the best next letter to the right. */
  var lines=[],i,j;
  L.forEach(function(a){
    var best=null,top=9;
    lines.forEach(function(l){
      var e=l[l.length-1],gap=a.x0-e.x1;if(gap<-T*.4||gap>T*2.2||a.h>e.h*2.2||e.h>a.h*2.2)return;
      var f=l.slope||0,d=Math.abs(a.y-(e.y+f*(a.x-e.x)));if(d>T*.55)return;
      var q=d/T*2+Math.max(0,gap)/T;if(q<top){top=q;best=l}
    });
    if(best){best.push(a);fit(best)}else lines.push([a]);
  });
  function fit(l){var p=l.slice(-9),N=p.length,mx=0,my=0,a=0,b=0;if(N<3){l.slope=l.slope||0;return}p.forEach(function(q){mx+=q.x/N;my+=q.y/N});p.forEach(function(q){a+=(q.x-mx)*(q.y-my);b+=(q.x-mx)*(q.x-mx)});l.slope=Math.max(-.6,Math.min(.6,a/(b+T*T*2)))}
  lines=lines.filter(function(l){return l.length>=2||l[0].h>T*.6});
  /* Join pieces that stand on the same line, such as "COTTON      100%". */
  var again=!quick;while(again){again=false;lines.sort(function(a,b){return a[0].x-b[0].x});
    for(i=0;i<lines.length&&!again;i++)for(j=i+1;j<lines.length;j++){var A=lines[i],B=lines[j],e=A[A.length-1],f=B[0],g=f.x0-e.x1,sl=A.length>2&&B.length>2?((A.slope||0)+(B.slope||0))/2:(A.length>B.length?A:B).slope||0;
      if(g>-T*.5&&g<T*9&&Math.abs(f.y-(e.y+sl*(f.x-e.x)))<T*(g<T*3?.75:.45)){lines[i]=A.concat(B);fit(lines[i]);lines.splice(j,1);again=true;break}}}
  lines=lines.filter(function(l){return l.length>=3}).map(function(l){
    var hs=l.map(function(a){return a.h}).sort(function(a,b){return a-b}),h=hs[hs.length*.6|0],N=l.length,out={l:l,h:h,x0:l[0].x0,x1:Math.max.apply(0,l.map(function(a){return a.x1}))};
    out.at=function(X){var a=0,b=0,c=0,d=0,e=0,R=T*5;l.forEach(function(p){var z=(p.x-X)/R,w=Math.exp(-z*z/2)+1e-4;a+=w;b+=w*(p.x-X);c+=w*(p.x-X)*(p.x-X);d+=w*p.y;e+=w*(p.x-X)*p.y});var q=a*(c+T*T*a)-b*b;return[(d*(c+T*T*a)-b*e)/q,(a*e-b*d)/q]};
    out.y=out.at((out.x0+out.x1)/2)[0];return out});
  lines.sort(function(a,b){return a.y-b.y});
  return lines;
}
/* How well do the letters stand in lines? Letters are taller than wide, so this also tells upright from sideways. */
function neat(lines,T){
  var sc=0,tall=[];
  lines.forEach(function(l){var N=l.l.length,bad=0;l.l.forEach(function(p){bad+=Math.abs(p.y-l.at(p.x)[0])/T/N;tall.push(p.h/p.w)});if(N>3)sc+=Math.pow(N,1.5)*Math.max(.1,1-3*bad)});
  tall.sort(function(a,b){return a-b});return sc*Math.min(1.6,tall[tall.length>>1]||0);
}
/* Chooses the direction in which the letters of a block make the best lines. */
function upright(b){
  var T=b.h*b.k,mid=b.x*b.k,mod=b.y*b.k,l=b.l,top=-1,best=b.a,last;
  if(l.length>500)l=l.slice().sort(function(p,q){return Math.hypot(p.x-mid,p.y-mod)-Math.hypot(q.x-mid,q.y-mod)}).slice(0,500);
  function go(a){
    var q=a*Math.PI/180,cs=Math.cos(q),sn=Math.sin(q),lines=chain(l.map(function(p){
      var w=3.46*Math.sqrt(Math.max(.2,p.vx*cs*cs+p.vy*sn*sn+2*p.vz*cs*sn)),h=3.46*Math.sqrt(Math.max(.2,p.vx*sn*sn+p.vy*cs*cs-2*p.vz*cs*sn)),x=p.x*cs+p.y*sn;
      return{x:x,y:p.y*cs-p.x*sn,w:w,h:h,x0:x-w/2,x1:x+w/2};
    }).filter(function(p){return p.h>=T*.4&&p.h<=T*1.9&&p.w<T*4}),T,true),v=neat(lines,T);last=lines;
    if(v>top+1e-6){top=v;best=a}
  }
  go(b.a);for(var a=-90;a<90;a+=15)go(a);var m=best;[-8,8,-4,4].forEach(function(d){go(m+d)});
  /* The lines may still climb or fall: turn by that much, if the lines stay as good. */
  var was=top,keep=best;go(keep);var lean=0,sum=0;(last||[]).forEach(function(l){var N=l.l.length;if(N>3){lean+=N*l.at((l.x0+l.x1)/2)[1];sum+=N}});
  if(sum){lean=Math.atan(lean/sum)*180/Math.PI;if(Math.abs(lean)>2){top=was*.8;go(keep+lean);if(best===keep)top=was}}
  var r=best*Math.PI/180,c=Math.cos(r),s=Math.sin(r),x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  b.l.forEach(function(p){var X=p.x*c+p.y*s,Y=p.y*c-p.x*s,e=p.s/2;x0=Math.min(x0,X-e);x1=Math.max(x1,X+e);y0=Math.min(y0,Y-e);y1=Math.max(y1,Y+e)});
  var X=(x0+x1)/2,Y=(y0+y1)/2;
  b.a=best;b.lines=top;b.x=(X*c-Y*s)/b.k;b.y=(X*s+Y*c)/b.k;b.w=(x1-x0)/b.k;b.t=(y1-y0)/b.k;return b;
}
/* Follows each line of letters in an upright cut and lays the lines straight under each other, with letters P high. */
function straight(c,T,P,few){
  var W=c.width,H=c.height,s=c.getContext("2d",{willReadFrequently:true}).getImageData(0,0,W,H).data,n=W*H,m=new Uint8Array(n),i,x,y,st=new Int32Array(n),L=[];
  for(i=0;i<n;i++)if(s[i*4]<120)m[i]=1;
  for(i=0;i<n;i++)if(m[i]===1){
    var k=0,a=0,x0=W,x1=0,y0=H,y1=0;st[k++]=i;m[i]=2;
    while(k){var j=st[--k];x=j%W;y=(j-x)/W;a++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(var v=-1;v<2;v++)for(var u=-1;u<2;u++){var X=x+u,Y=y+v;if(X>=0&&Y>=0&&X<W&&Y<H&&m[Y*W+X]===1){m[Y*W+X]=2;st[k++]=Y*W+X}}}
    var w=x1-x0+1,h=y1-y0+1;if(h>=T*.4&&h<=T*1.9&&w<T*4&&w>=T*.08&&x0>1&&x1<W-2)L.push({x:(x0+x1)/2,y:(y0+y1)/2,w:w,h:h,x0:x0,x1:x1});
  }
  var lines=chain(L,T);
  /* Only the longest lines, for a quick first look. */
  if(few&&lines.length>few){var long=lines.slice().sort(function(a,b){return b.l.length-a.l.length}).slice(0,few);lines=lines.filter(function(q){return long.indexOf(q)>=0});var cutoff=true}
  lines=lines.slice(0,26);if(!lines.length)return null;
  /* A little wider than the marks that were found, so a damaged first or last letter is not lost. */
  var row=Math.round(P*1.75),wide=0;lines.forEach(function(l){l.k=P/Math.max(T*.5,Math.min(T*1.6,l.h));l.x0-=T*2.2;l.x1+=T*2.2;wide=Math.max(wide,(l.x1-l.x0)*l.k)});
  var out=document.createElement("canvas");out.width=Math.min(3000,Math.round(wide+P*2));out.height=row*lines.length+P;var ox=out.getContext("2d"),im=ox.createImageData(out.width,out.height),d=im.data;for(i=0;i<d.length;i++)d[i]=255;
  lines.forEach(function(l,r){
    var end=Math.min(out.width-P,Math.round((l.x1-l.x0)*l.k+P));
    for(var X=Math.round(P*.5);X<end+P*.5;X++){var sx=l.x0+(X-P)/l.k,q=l.at(sx),sl=q[1],nrm=1/Math.sqrt(1+sl*sl);
      for(var Y=0;Y<row;Y++){var v=(Y-row/2)/l.k,U=sx-v*sl*nrm,V=q[0]+v*nrm,a=Math.floor(U),b=Math.floor(V);if(a<0||b<0||a>=W-1||b>=H-1)continue;
        var fu=U-a,fv=V-b,z=b*W+a,g=(s[z*4]*(1-fu)+s[z*4+4]*fu)*(1-fv)+(s[(z+W)*4]*(1-fu)+s[(z+W)*4+4]*fu)*fv;
        /* Fade near the edge of the strip: there are the tops and tails of other lines. */
        var ed=Math.abs(Y-row/2)/(P);if(ed>.72)g=255-(255-g)*Math.max(0,1-(ed-.72)/.12);
        i=((Math.round(P/2)+r*row+Y)*out.width+X)*4;d[i]=d[i+1]=d[i+2]=g;}}
  });
  ox.putImageData(im,0,0);out.part=!!cutoff;return out;
}
window.HILO_SMALL={find:find,upright:upright,cut:cut,straight:straight,soften:soften};
})();
