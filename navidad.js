// ===== Navidad: luces, nieve, regalo y árbol. Se apaga sola después del 6 de enero. =====
(()=>{
const{$,$$,SIN,quieto}=CHISPA,R=document.documentElement;if(!R.classList.contains('navi'))return;
const TAU=Math.PI*2,C=['#FFD24A','#2FE073','#FFFFFF','#FF3347','#4CC3FF'],azar=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};

// Gorro
$('.logo').insertAdjacentHTML('beforeend','<svg class="gorro" viewBox="0 0 64 52" aria-hidden="true"><path d="M10 38C12 16 28 4 44 8c8 2 12 10 11 20-4-7-8-9-13-9 4 6 7 12 8 19z" fill="#B80F22"/><rect x="5" y="34" width="50" height="14" rx="7" fill="#fff"/><circle cx="55" cy="29" r="8" fill="#fff"/></svg>');

// Luces: cable en ondas con focos que se mecen al hacer scroll
const L=document.createElement('div');L.className='luces';L.setAttribute('aria-hidden','true');$('header').append(L);let anchoL=0;
function luces(){const W=innerWidth;if(W===anchoL)return;anchoL=W;const n=Math.max(4,Math.round(W/170)),w=W/n;let d='M0 2',f='',k=0;for(let i=0;i<n;i++){const x=i*w;d+=`Q${x+w/2} 30 ${x+w} 2`;for(const u of[.14,.38,.62,.86]){const px=x+w*u,py=2*(1-u)**2+60*u*(1-u)+2*u*u;f+=`<g class="foco-l" style="--n:${k}"><rect x="${px-3}" y="${py-1}" width="6" height="6" rx="1.5" fill="#120E12"/><path d="M${px} ${py+4}c7 4 8 14 0 20c-8-6-7-16 0-20z" fill="${C[k++%5]}" stroke="#120E12" stroke-width="1.5"/></g>`}}
 L.innerHTML=`<svg width="${W}" height="44" viewBox="0 0 ${W} 44"><path d="${d}" fill="none" stroke="#1F7A4A" stroke-width="3"/>${f}</svg>`}
luces();let y0=scrollY,alto=0;addEventListener('scroll',()=>{if(SIN||quieto())return;const d=Math.max(-26,Math.min(26,(scrollY-y0)*.7));y0=scrollY;L.style.setProperty('--g',d+'deg');clearTimeout(alto);alto=setTimeout(()=>L.style.setProperty('--g','0deg'),90)},{passive:true});

// Nieve por toda la página, ligera
const nv=document.createElement('canvas');nv.id='nieve';nv.setAttribute('aria-hidden','true');if(!SIN)document.body.append(nv);const ng=nv.getContext('2d');let NW=0,NH=0,F=[];
function mideN(){const d=Math.min(devicePixelRatio||1,1.5);NW=innerWidth;NH=innerHeight;nv.width=NW*d;nv.height=NH*d;ng.setTransform(d,0,0,d,0,0);const n=NW<821?26:54;if(F.length!==n)F=Array.from({length:n},(_,i)=>({x:azar(i),y:azar(i+99),r:1.6+azar(i+7)*3.4,v:.0007+azar(i+31)*.0012,f:i}))}
function copo(x,y,r,a){ng.save();ng.translate(x,y);ng.rotate(a);ng.lineWidth=Math.max(1.4,r*.34);ng.beginPath();for(let k=0;k<4;k++){const c=Math.cos(k*Math.PI/4)*r*1.7,s=Math.sin(k*Math.PI/4)*r*1.7;ng.moveTo(-c,-s);ng.lineTo(c,s)}ng.stroke();ng.restore()}
function nieva(t){if(!quieto()&&!document.hidden){ng.clearRect(0,0,NW,NH);ng.fillStyle=ng.strokeStyle='#fff';ng.lineCap='round';ng.globalAlpha=.8;F.forEach(o=>{o.y+=o.v;if(o.y>1.03){o.y=-.03;o.x=Math.random()}const x=o.x*NW+Math.sin(t/1400+o.f)*22,y=o.y*NH;if(o.f%4===0)copo(x,y,o.r*1.25,t/1800+o.f);else{ng.beginPath();ng.arc(x,y,o.r,0,TAU);ng.fill()}})}requestAnimationFrame(nieva)}
mideN();if(!SIN)requestAnimationFrame(nieva);

// Promo: moño y cuenta regresiva real
const pr=$('#promo');if(!pr.hidden){pr.insertAdjacentHTML('beforeend','<svg class="mono-r" viewBox="0 0 104 74" aria-hidden="true"><g fill="#FF3347" stroke="#120E12" stroke-width="3" stroke-linejoin="round"><path d="M48 40L30 72l-3-12-12 2 24-28zM56 40l18 32 3-12 12 2-24-28z"/><path d="M52 34C38 6 8 0 6 20s26 26 46 14zM52 34C66 6 96 0 98 20s-26 26-46 14z"/><circle cx="52" cy="33" r="10"/></g></svg><p class="cuenta-r"><span>Se acaba en</span><b id="reloj"></b></p>');
 const fin=Date.parse('2027-01-01T00:00:00-07:00'),dos=n=>String(n).padStart(2,'0'),tic=()=>{const s=Math.floor((fin-Date.now())/1000);if(s<=0){pr.hidden=true;return clearInterval(rj)}const d=Math.floor(s/86400);$('#reloj').textContent=(d?d+(d===1?' día ':' días '):'')+dos(Math.floor(s/3600)%24)+':'+dos(Math.floor(s/60)%60)+':'+dos(s%60)};const rj=setInterval(tic,1000);tic()}

// Árbol: las palabras suben en espiral y las luces van entre ellas
const sec=$('#fiestas'),cv=$('#arbol'),g=cv.getContext('2d'),hoy=new Date(Date.now()-252e5);sec.hidden=false;$('#anio').textContent=hoy.getUTCFullYear()+(hoy.getUTCMonth()===11?1:0);
const TX='VIDEOS·FOTOS·POSTS·PLANES·INVITACIONES·PÁGINAS·LOGOS·EVENTOS·',N=210,VU=8.5,P=Array.from({length:N},(_,i)=>{const u=Math.sqrt((i+4)/(N+4));return{u,a:u*VU*TAU,c:TX[i%TX.length],i}});let W=0,H=0,giro=0,vel=.35,luz=0,cerca=false,anda=false,antes=0,sx=null,movio=0;
function mide(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
function pinta(t){g.clearRect(0,0,W,H);const al=H*.76,top=H*.13,rad=Math.min(W*.44,al*.43);g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#7A4526';g.beginPath();g.roundRect(W/2-rad*.1,top+al,rad*.2,H*.08,6);g.fill();
 P.map(p=>{const a=p.a+giro,z=Math.cos(a);return{p,z,x:W/2+Math.sin(a)*rad*p.u,y:top+al*p.u+z*rad*p.u*.16}}).sort((a,b)=>a.z-b.z).forEach(({p,z,x,y})=>{const k=(z+1)/2,s=(H*.036+H*.02*p.u)*(.62+k*.5);
  if(p.c==='·'||p.i%6===5){const on=.5+.5*Math.sin(t*3.4+p.i*1.7),q=Math.max(on,luz);g.globalAlpha=.35+.65*k;g.fillStyle=C[p.i%5];const r=s*(.34+.16*q);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();if(q>.55){g.globalAlpha=(q-.5)*.5*k;g.beginPath();g.arc(x,y,r*2.3,0,TAU);g.fill()}g.globalAlpha=1;return}
  g.font=`${s*1.25}px Anton`;g.fillStyle=k<.4?'#14804A':k<.7?'#1FB862':'#2FE073';g.save();g.translate(x,y);g.scale(Math.max(.16,Math.abs(z)),1);g.fillText(p.c,0,0);g.restore()});
 // La estrella es la chispa del logo
 g.save();g.translate(W/2,top+al*.05);g.rotate(Math.sin(t*1.3)*.14);const e=H*.062*(1+luz*.25);g.strokeStyle='#FFD24A';g.lineCap='round';g.lineWidth=e*.22;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU;g.moveTo(Math.cos(a)*e*.42,Math.sin(a)*e*.42);g.lineTo(Math.cos(a)*e,Math.sin(a)*e)}g.stroke();g.restore()}
function corre(a){if(!cerca||SIN){anda=false;return}const d=Math.min(.05,(a-antes)/1000||0);antes=a;if(!quieto()&&!document.hidden){giro+=vel*d;vel+=(.35-vel)*d*1.3;luz=Math.max(0,luz-d*.45);pinta(a/1000)}requestAnimationFrame(corre)}
cv.onpointerdown=e=>{sx=e.clientX;movio=0};cv.onpointermove=e=>{if(sx===null)return;const d=e.clientX-sx;sx=e.clientX;movio+=Math.abs(d);giro+=d*.008;vel=d*.35;if(SIN||quieto())pinta(1)};cv.onpointerup=()=>{if(sx!==null&&movio<6){luz=1;vel=5;if(SIN||quieto())pinta(1)}sx=null};cv.onpointercancel=cv.onpointerleave=()=>sx=null;
new IntersectionObserver(([e])=>{cerca=e.isIntersecting;if(cerca&&!anda&&!SIN){anda=true;antes=performance.now();requestAnimationFrame(corre)}},{rootMargin:'60px'}).observe(cv);
addEventListener('resize',()=>{luces();mideN();mide();pinta(1)});mide();pinta(1);document.fonts.load('40px Anton','VÁ').then(()=>pinta(1));
// Música: cumbia con la melodía de Jingle Bells (1857, dominio público). Solo suena si la prenden.
const bm=document.createElement('button');bm.type='button';bm.id='musica';bm.setAttribute('aria-pressed','false');bm.innerHTML='<span class="ecua" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>Ponle música</b>';$('#pausa').before(bm);const esconde=ms=>{clearTimeout(bm.k);bm.k=setTimeout(()=>bm.classList.add('chico'),ms)};esconde(8000);
const VUELTA=62.60868,calla=new Set();let ac=null,vol=null,pista=null,suena=false,carga=false;
function oye(){if(!vol)return;const si=suena&&!calla.size;if(si)ac.resume();vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(si?.55:0,ac.currentTime,.12);clearTimeout(oye.k);if(!si)oye.k=setTimeout(()=>ac.suspend(),700)}
function rotulo(t){bm.lastChild.textContent=t||(suena?'Quitar música':'Ponle música');bm.classList.toggle('on',suena);bm.setAttribute('aria-pressed',suena);bm.classList.remove('chico');esconde(t==='Cargando…'?6e4:t?6000:1800)}
bm.onclick=async()=>{if(carga)return;if(pista){suena=!suena;rotulo();oye();return}
 carga=true;rotulo('Cargando…');
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const r=await fetch('m/navidad.mp3');if(!r.ok)throw 0;const d=await r.arrayBuffer(),b=await new Promise((si,no)=>ac.decodeAudioData(d,si,no));
  vol=ac.createGain();vol.gain.value=0;vol.connect(ac.destination);pista=ac.createBufferSource();pista.buffer=b;pista.loop=true;pista.loopStart=.1;pista.loopEnd=.1+VUELTA;pista.connect(vol);pista.start(0,.25);suena=true;rotulo();oye()}
 catch(e){pista=null;rotulo('No cargó, toca otra vez')}carga=false};
// Se calla cuando abren el creador, ponen un video o cambian de pestaña
const razon=(k,si)=>{si?calla.add(k):calla.delete(k);oye()};
$$('dialog').forEach(d=>new MutationObserver(()=>razon('creador',!!document.querySelector('dialog[open]'))).observe(d,{attributes:true,attributeFilter:['open']}));
const vids=()=>razon('video',$$('video').some(v=>!v.paused&&!v.ended&&!v.muted));['play','pause','ended','volumechange'].forEach(e=>document.addEventListener(e,vids,true));
document.addEventListener('visibilitychange',()=>razon('oculta',document.hidden));
addEventListener('scroll',()=>{if(!carga&&scrollY>120)bm.classList.add('chico')},{passive:true});
$('#neg').placeholder='Tacos Beto, asada a $25, navideño y con nieve';
})();
