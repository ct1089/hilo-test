/* Reads the words in a photo, on the person's own device. The photo is never sent anywhere.
   It uses Tesseract (free, Apache 2.0 licence) from the folder "reader".
   The small print is first found and straightened in lines.js. */
(function(){
"use strict";
var LIMIT=15000; /* stop after this many milliseconds and ask the person to type */
var worker=null,loading=null,tell=function(){};
var can=/^https?:$/.test(location.protocol)&&typeof WebAssembly!=="undefined";
function script(u){return new Promise(function(ok,no){var s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=function(){no(new Error("reader"))};document.head.appendChild(s)})}
function start(){
  if(worker)return Promise.resolve(worker);
  if(!loading)loading=(window.Tesseract?Promise.resolve():script("reader/tesseract.min.js")).then(function(){
    var base=new URL("reader/",location.href).href;
    return Tesseract.createWorker("eng",1,{workerPath:base+"worker.min.js",corePath:base.slice(0,-1),langPath:base+"lang",workerBlobURL:false,logger:function(m){if(m.status==="recognizing text")tell(m.progress)}});
  }).then(function(w){return w.setParameters({tessedit_pageseg_mode:"6",preserve_interword_spaces:"1"}).then(function(){return worker=w})}).catch(function(e){loading=null;throw e});
  return loading;
}
/* Grey, evenly lit, dark letters on white. Labels are often black with white letters, so it checks that too. */
function prepare(src,turn,flatten,flip,size,soft){
  var w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,max=Math.max(w,h),k=Math.min(2.5,(size||1700)/max);
  var W=Math.round(w*k),H=Math.round(h*k),q0=turn*Math.PI/180,sn=Math.abs(Math.sin(q0)),cs=Math.abs(Math.cos(q0)),c=document.createElement("canvas");
  c.width=Math.round(W*cs+H*sn);c.height=Math.round(W*sn+H*cs);var x=c.getContext("2d",{willReadFrequently:true});x.fillStyle="#999";x.fillRect(0,0,c.width,c.height);
  x.translate(c.width/2,c.height/2);x.rotate(turn*Math.PI/180);x.imageSmoothingQuality="high";x.drawImage(src,-W/2,-H/2,W,H);x.setTransform(1,0,0,1,0,0);
  var im=x.getImageData(0,0,c.width,c.height),d=im.data,n=c.width*c.height,g=new Float32Array(n),sum=0,i;
  for(i=0;i<n;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  if(soft)HILO_SMALL.soften(g,c.width,c.height,soft);for(i=0;i<n;i++)sum+=g[i];
  var dark=sum/n<95;
  if(flatten){
    var ww=c.width,hh=c.height,I=new Float64Array((ww+1)*(hh+1)),r=Math.round(Math.max(ww,hh)/30),xx,yy,q=new Float32Array(n),cube=0;
    for(yy=0;yy<hh;yy++){var row=0;for(xx=0;xx<ww;xx++){row+=g[yy*ww+xx];I[(yy+1)*(ww+1)+xx+1]=I[yy*(ww+1)+xx+1]+row}}
    for(yy=0;yy<hh;yy++)for(xx=0;xx<ww;xx++){var a=Math.max(0,xx-r),b=Math.min(ww,xx+r+1),t=Math.max(0,yy-r),u=Math.min(hh,yy+r+1),m=(I[u*(ww+1)+b]-I[t*(ww+1)+b]-I[u*(ww+1)+a]+I[t*(ww+1)+a])/((b-a)*(u-t));i=yy*ww+xx;q[i]=g[i]-m;cube+=q[i]*q[i]*q[i]}
    /* Letters are the few points that stand out. Light ones mean a dark label. */
    dark=cube>0;if(flip)dark=!dark;
    var bins=new Uint32Array(256),lo=0,hi=0,k2=0;for(i=0;i<n;i++)bins[Math.max(0,Math.min(255,Math.round(128+(dark?-q[i]:q[i]))))]++;
    for(i=0;i<256;i++){k2+=bins[i];if(k2<n*.02)lo=i;if(k2<n*.6)hi=i}
    if(hi-lo<24)lo=hi-24;
    for(i=0;i<n;i++){var v=(128+(dark?-q[i]:q[i])-lo)/(hi-lo);v=(v-.25)/.5*255;d[i*4]=d[i*4+1]=d[i*4+2]=v<0?0:v>255?255:v}
  }else for(i=0;i<n;i++)d[i*4]=d[i*4+1]=d[i*4+2]=dark!==!!flip?255-g[i]:g[i];
  x.putImageData(im,0,0);return c;
}
/* How crooked are the lines of text? Looks for the angle at which the letters line up best. */
function tilt(src){
  var w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,k=500/Math.max(w,h),W=Math.round(w*k),H=Math.round(h*k),c=document.createElement("canvas");
  c.width=W;c.height=H;var x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(src,0,0,W,H);
  var d=x.getImageData(0,0,W,H).data,px=[],py=[],g=new Float32Array(W*H),X,Y,i;
  for(i=0;i<g.length;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;HILO_SMALL.soften(g,W,H,1.6);
  for(Y=0;Y<H-1;Y++)for(X=0;X<W-1;X++){i=Y*W+X;if(Math.abs(g[i]-g[i+W])>14){px.push(X);py.push(Y)}}
  var best=0,top=0;
  for(var a=-44;a<=44;a+=2){
    var s=Math.sin(a*Math.PI/180),q=Math.cos(a*Math.PI/180),n=new Float64Array(W+H+W+2),v=0,j;
    for(j=0;j<px.length;j++)n[Math.round(py[j]*q+px[j]*s)+W]++;
    for(j=1;j<n.length;j++)v+=(n[j]-n[j-1])*(n[j]-n[j-1]);
    if(v>top){top=v;best=a}
  }
  return best;
}
/* Reads in steps, and stops as soon as two readings agree (see "vote" in label.js), or when it takes too long.
   1. Each block of small print: cut out, upright and upside down, with its lines pulled straight (lines.js).
   2. Where a fabric is seen: the same block again in other ways.
   3. The whole photo, as it is. */
var WAYS=[["line",32,32,null],["line",44,40,null],["plain",32,"6",null],["line",32,32,{soft:0,r:.8,lo:.3}],["line",44,40,{soft:0}],["plain",42,"11",null],["line",32,32,{soft:2}]];
function read(img,progress){
  var all=[],best={text:"",found:0,sure:false,raw:"",turn:0},done=0,total=26,over=false,timer;
  /* hilo-78 (Tester LOW C): stopping the reader while it was starting a step gave "Cannot read properties of null
     (reading 'postMessage')". Now the time limit only lets go of it (the next read starts a fresh one) and it is
     stopped as soon as its current step has ended, so no step can start on a stopped reader. */
  var busy=0,quit=null;
  var late=new Promise(function(ok){timer=setTimeout(function(){over=true;var x=worker;if(x){worker=loading=null;if(busy)quit=x;else x.terminate()}ok(best)},LIMIT)});
  function rest(){return new Promise(function(ok){setTimeout(ok,0)})}
  var work=start().then(function(w){
    function words(c,mode,turn,name){
      if(over||!c)return Promise.resolve(null);
      tell=function(p){progress&&!over&&progress(Math.min(.97,(done+p)/total))};
      busy++;
      return w.setParameters({tessedit_pageseg_mode:mode}).then(function(){return over?null:w.recognize(c)}).finally(function(){if(!--busy&&quit){quit.terminate();quit=null}}).then(function(r){
        if(!r)return null;var t=r.data.text,q=HILO_LABEL.clean(t);q.raw=t;q.turn=turn;q.conf=r.data.confidence;q.some=q.found||(q.words||[]).length?1:0;done++;
        window.HILO_LOG&&HILO_LOG.push([name,Math.round(turn),t.slice(0,300)]);all.push(q);best=HILO_LABEL.vote(all);return q;
      });
    }
    function way(b,turn,n,few){
      var a=WAYS[n],line=a[0]==="line",o={mx:line?24:8,my:line?8:4};for(var z in a[3]||{})o[z]=a[3][z];
      return rest().then(function(){
        if(over)return null;var c=HILO_SMALL.cut(img,b,turn,a[1],o);if(line)c=HILO_SMALL.straight(c,c.T,a[2],few);if(!c)return null;
        return words(c,line?"6":a[2],b.a+turn,b.id+(turn?"u":"")+":"+n+(c.part?"?":"")).then(function(q){if(q)q.part=c.part;return q});
      });
    }
    /* One after the other, until "stop" says it is enough. */
    function each(list,go,stop){var i=0;function next(){return i>=list.length||over||stop&&stop()?Promise.resolve():Promise.resolve(go(list[i++])).then(next)}return next()}
    function sure(){return best.sure}
    var blocks,looks=[];
    /* Reads a whole block. Goes on in other ways only when there is something about fabric in it. */
    function more(x){
      var any=x.r&&x.r.some,ways=x.r&&!x.r.part?[1,2]:[0,1,2];x.done=true;
      return each(ways,function(n){return way(x.b,x.turn,n).then(function(q){if(q&&q.some)any=1})},sure).then(function(){if(any)return each([3,4,5,6],function(n){return way(x.b,x.turn,n)},sure)});
    }
    return rest().then(function(){
      blocks=HILO_SMALL.find(img).slice(0,8).map(HILO_SMALL.upright);
      blocks=blocks.filter(function(b){return b.lines>0||b.n<40}).sort(function(p,q){return q.lines*q.c-p.lines*p.c}).slice(0,5);blocks.forEach(function(b,i){b.id=i});
      total=12+blocks.length*3;
      /* A quick look at a few lines, upright and upside down. Cloth also makes "letters", but those read badly. */
      return each(blocks,function(b){
        return way(b,0,0,4).then(function(p){return way(b,180,0,4).then(function(q){
          var turn=!q||p&&(p.some>q.some||p.some===q.some&&p.conf>=q.conf)?0:180,r=turn?q:p;
          looks.push({b:b,turn:turn,r:r,worth:r?(r.some?100:/\d\d ?%/.test(r.raw)?40:0)+r.conf:b.n<40?30:0});
          if(r&&r.some)return more(looks[looks.length-1]);
        })});
      },sure);
    }).then(function(){
      return each(looks.filter(function(x){return!x.done&&x.worth>=30}).sort(function(a,b){return b.worth-a.worth}),more,sure);
    }).then(function(){
      if(best.sure||over)return;
      var t=tilt(img);
      /* turn, even out, swap dark and light, page mode, size, softness */
      return each([[t,1,0,"11",1000,1.5],[t,1,0,"6",1000,3],[t,1,0,"6",1600,1.5],[t,1,1,"11",1000,1.5],[0,0,0,"11",1400,0]],function(a){return rest().then(function(){return over?null:words(prepare(img,a[0],a[1],a[2],a[4],a[5]),a[3],a[0],"all")})},sure);
    }).then(function(){return best});
  });
  return Promise.race([work,late]).then(function(r){clearTimeout(timer);return r},function(e){clearTimeout(timer);throw e});
}
window.HILO_PHOTO={can:can,start:start,read:read};
})();
