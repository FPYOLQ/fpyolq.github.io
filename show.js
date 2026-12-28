// ===== El show de Videos: cuatro escenas que corren solas. No detiene el scroll. =====
(()=>{
const{$,$$,SIN,quieto}=CHISPA,cv=$('#show'),g=cv.getContext('2d'),TAU=Math.PI*2,INK='#120E12',NAVI=document.documentElement.classList.contains('navi'),PINK=NAVI?'#FF3347':'#FF2E93',LIME=NAVI?'#2FE073':'#D4FF3A',PAPER='#F7F5F0';
const DUR=[2.4,3,2.8,3.4],TOT=DUR.reduce((a,b)=>a+b),bt=$$('#cortes button');let W=0,H=0,t=SIN?4.6:0,antes=0,cerca=false,gira=false;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sale=x=>1-(1-lim(x))**4,rebota=x=>{x=lim(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
const letra=(s,f='Anton')=>g.font=f==='Anybody'?`900 ${s}px Anybody`:f==='Inter'?`800 ${s}px Inter`:`${s}px Anton`;
function cabe(R,w,h,f){letra(100,f);return Math.min(w/Math.max(...R.map(r=>g.measureText(r).width))*100,h/R.length/1.06)}
const caja=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const angosto=()=>W<H*1.15;

// 1. Muro de VIDEO: renglones que corren en sentidos contrarios y respiran a lo ancho
function muro(l){g.fillStyle=INK;g.fillRect(0,0,W,H);const n=angosto()?6:5,al=H/n;g.save();g.translate(W/2,H/2);g.rotate(-.06);const z=1.16+.9*(1-sale(l/.6));g.scale(z,z);g.translate(-W/2,-H/2);g.textBaseline='alphabetic';g.textAlign='left';
 const s=al*1.2;letra(s,'Anybody');const an=g.measureText('VIDEO').width;
 for(let i=-1;i<=n;i++){const e=.75+.5*Math.sin(l*2.6+i*.9)**2,p=(an+s*.22)*e,d=(i%2?1:-1)*(l*W*.42+i*70),y=i*al+al*.94,on=((Math.floor(l*7)+20-i*2)%7)===0;
  for(let x=(d%p+p)%p-p,k=0;x<W*1.15;x+=p,k++){g.save();g.translate(x,y);g.scale(e,1);if(on||i===Math.floor(n/2)){g.fillStyle=on?PINK:LIME;g.fillText('VIDEO',0,0)}else{g.lineWidth=2.5;g.strokeStyle=(i+k)%3?'#fff':PINK;g.strokeText('VIDEO',0,0)}g.restore()}}g.restore()}

// 2. Un feed que pasa volando y frena de golpe en la tarjeta que sí llama la atención
function feed(l){g.fillStyle=PAPER;g.fillRect(0,0,W,H);const aw=Math.min(W*.74,H*.98),ah=H*.74,paso=ah+H*.07,fr=sale(l/1.15),y0=-fr*paso*13,mov=1-lim(l/1.05),tiembla=l>.95&&l<1.35?Math.sin(l*75)*9*(1.35-l)/.4:0;
 g.save();g.translate(tiembla,0);
 for(let i=0;i<14;i++){const y=H/2-ah/2+y0+i*paso;if(y>H||y+ah<0||i===13)continue;const x=(W-aw)/2;g.fillStyle='#DFDAD2';caja(x,y,aw,ah,26);g.fill();g.fillStyle='#C6C0B7';g.beginPath();g.arc(x+44,y+44,20,0,TAU);g.fill();caja(x+78,y+36,aw*.3,16,8);g.fill();caja(x+24,y+82,aw-48,ah*.52,16);g.fill();caja(x+24,y+ah-54,aw*.55,16,8);g.fill()}
 const y=H/2-ah/2+y0+13*paso,golpe=rebota((l-.95)/.4),c=l>.95;g.save();g.translate(W/2,y+ah/2);const k=c?1+(Math.max(W/aw,H/ah)*1.02-1)*sale((l-1)/.45):1;
 if(y<H){g.fillStyle=LIME;caja(-aw/2*k,-ah/2*k,aw*k,ah*k,26*(2-k)>0?26*(2-k):0);g.fill()}g.restore();
 if(c){g.save();g.translate(W/2,H/2);g.fillStyle=NAVI?'#20CC61':'#BDEB1E';g.rotate(l*.35);for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,Math.max(W,H)*sale((l-1)/.5),i/12*TAU,(i+.5)/12*TAU);g.fill()}g.restore();
  const R=['QUE SE','DETENGAN'],s=cabe(R,W*.86,H*.74);g.textAlign='center';g.textBaseline='middle';R.forEach((r,n)=>{const p=rebota((l-1.05-n*.13)/.35);if(p<=0||l<1.05+n*.13)return;g.save();g.translate(W/2,H/2+(n-(R.length-1)/2)*s*1.06);const q=3-2*p;g.scale(q,q);g.rotate((1-p)*.2);letra(s);g.fillStyle=INK;g.fillText(r,0,s*.06);g.restore()})}
 g.restore();if(mov>.1){g.globalAlpha=mov*.5;g.fillStyle=PAPER;for(let i=0;i<9;i++)g.fillRect((i*.13+.02)*W,(i*97+l*4200)%H,3,H*.4);g.globalAlpha=1}}

// 3. Las letras se llenan como la barra de un reproductor
function lleno(l){g.fillStyle=PINK;g.fillRect(0,0,W,H);const R=angosto()?['QUE LO','VEAN','COMPLETO']:['QUE LO VEAN','COMPLETO'],s=cabe(R,W*.9,H*.76),N=R.length;g.textAlign='center';g.textBaseline='middle';const tot=lim((l-.35)/1.75)*N;
 R.forEach((r,n)=>{const y=H/2+(n-(N-1)/2)*s*1.06,e=sale((l-n*.08)/.4);letra(s);const an=g.measureText(r).width,x=W/2+(1-e)*(n%2?1:-1)*W;g.lineWidth=3;g.strokeStyle=INK;g.strokeText(r,x,y+s*.06);const p=lim(tot-n);g.save();g.beginPath();const o=Math.sin(l*9)*s*.04;g.moveTo(x-an/2-20,y-s);g.lineTo(x-an/2-20+(an+40)*p+o+s*.08,y-s);g.lineTo(x-an/2-20+(an+40)*p-o-s*.08,y+s);g.lineTo(x-an/2-20,y+s);g.clip();g.fillStyle=INK;g.fillText(r,x,y+s*.06);g.restore();
  if(p>0&&p<1){g.fillStyle=LIME;const px=x-an/2-20+(an+40)*p;caja(px-5,y-s*.56,10,s*1.12,5);g.fill();g.beginPath();g.arc(px,y-s*.56,15,0,TAU);g.fill()}});
 const f=(l-2.12)/.55;if(f>0)for(let i=0;i<16;i++){const a=i/16*TAU,r=sale(f)*Math.max(W,H)*.6;g.lineCap='round';g.lineWidth=16*(1-lim(f));g.strokeStyle=i%2?LIME:'#fff';if(g.lineWidth<1)continue;g.beginPath();g.moveTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);g.lineTo(W/2+Math.cos(a)*(r+60),H/2+Math.sin(a)*(r+60));g.stroke()}}

// 4. Mensajes que caen y se amontonan
const MSJ=['¿Qué precio tiene?','Quiero dos','¿Hacen envíos?','¿Abren hoy?','Apártame uno','¿Dónde están?','¡Lo quiero!','¿Aceptan tarjeta?','Mándame ubicación','¿Todavía hay?','Voy para allá','¿Me agendas?'];if(NAVI){MSJ[1]='Es para regalo';MSJ[3]='¿Abren el 31?';MSJ[6]='¡Feliz Navidad!'}
function chat(l){g.fillStyle=INK;g.fillRect(0,0,W,H);const s=lim(W*.03,17,30),col=angosto()?2:4,al=s*2.5,fil=Math.ceil(MSJ.length/col);letra(s,'Inter');g.textBaseline='middle';
 MSJ.forEach((m,i)=>{const p=(l-.06*i)/.55;if(p<=0)return;const c=i%col,f=Math.floor(i/col),an=g.measureText(m).width+s*1.7,cx=lim(W*(c+.5)/col+Math.sin(i*2.3)*W*.02,an/2+14,W-an/2-10),y=H*(.13+.74*(fil>1?f/(fil-1):.5)),b=rebota(p);g.save();g.translate(cx,y-(1-b)*H*1.1+Math.sin(l*3+i)*5);g.rotate((1-b)*.8+Math.sin(i*5)*.09);g.fillStyle=[ '#fff',PINK,'#fff',NAVI?'#FFD24A':'#FFD3E7'][i%4];caja(-an/2,-al/2,an,al,al*.36);g.fill();g.beginPath();g.moveTo(-an/2+al*.2,al*.2);g.lineTo(-an/2-al*.14,al*.62);g.lineTo(-an/2+al*.62,al*.45);g.fill();g.fillStyle=INK;g.textAlign='center';letra(s,'Inter');g.fillText(m,0,s*.05);g.restore()});
 const q=(l-1.15)/.4;if(q>0){const R=angosto()?['QUE TE','ESCRIBAN']:['QUE TE ESCRIBAN'],z=cabe(R,W*.84,H*.5),b=rebota(q),ah=R.length*z*1.06+z*.3;letra(z);const an=Math.max(...R.map(r=>g.measureText(r).width))+z*.4;g.save();g.translate(W/2,H/2);g.scale(b,b);g.rotate(-.035+Math.sin(l*4)*.012);g.fillStyle=LIME;caja(-an/2,-ah/2,an,ah,z*.16);g.fill();g.fillStyle=INK;g.textAlign='center';R.forEach((r,n)=>{letra(z);g.fillText(r,0,(n-(R.length-1)/2)*z*1.06+z*.06)});g.restore()}}

const ESC=[muro,feed,lleno,chat];
function donde(){let a=0,i=0;while(i<3&&t>=a+DUR[i])a+=DUR[i++];return[i,t-a]}
function mide(){const d=Math.min(devicePixelRatio||1,2),b=$('#cortes').offsetHeight;W=cv.clientWidth;H=cv.clientHeight-b;cv.width=Math.round(W*d);cv.height=Math.round(cv.clientHeight*d);g.setTransform(d,0,0,d,0,0)}
function pinta(){const[i,l]=donde();g.save();g.beginPath();g.rect(0,0,W,H);g.clip();ESC[i](l);
 // corte: la escena que entra barre a la anterior con dos franjas
 if(l<.28&&!SIN&&(i||t>TOT*.5||vuelta)){const q=l/.28;[LIME,'#fff'].forEach((c,n)=>{g.fillStyle=c;const x=W*(q*1.6-n*.3)-W*.3;g.beginPath();g.moveTo(x,0);g.lineTo(x+W*.26,0);g.lineTo(x+W*.12,H);g.lineTo(x-W*.14,H);g.fill()})}
 g.restore();bt.forEach((b,n)=>{b.classList.toggle('on',n===i);b.classList.toggle('ya',n<i);b.style.setProperty('--p',n<i?1:n>i?0:lim(l/DUR[i]).toFixed(3))})}
let vuelta=0;
function anda(a){if(!cerca||SIN){gira=false;return}const d=Math.min(.05,(a-antes)/1000||0);antes=a;if(!quieto()&&!document.hidden){t+=d;if(t>=TOT){t-=TOT;vuelta++}pinta()}requestAnimationFrame(anda)}
function va(){if(!gira&&!SIN){gira=true;antes=performance.now();requestAnimationFrame(anda)}}
function salta(i){t=DUR.slice(0,i).reduce((a,b)=>a+b,0)+(SIN||quieto()?DUR[i]*.75:0);pinta()}
bt.forEach((b,i)=>b.onclick=()=>salta(i));cv.onclick=()=>salta((donde()[0]+1)%4);
new IntersectionObserver(([e])=>{cerca=e.isIntersecting;if(cerca)va()},{rootMargin:'60px'}).observe(cv);
addEventListener('resize',()=>{mide();pinta()});
mide();pinta();Promise.all(['900 40px Anybody','40px Anton','800 40px Inter'].map(f=>document.fonts.load(f,'QUEÑ¿'))).then(()=>{mide();pinta()});
})();
