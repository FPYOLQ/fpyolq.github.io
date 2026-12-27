{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement;
const wa=t=>'https://wa.me/526442107795?text='+encodeURIComponent(t);
// Si ya escribió su negocio, todos los mensajes de WhatsApp lo llevan
let negocio='';const ligas=()=>$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa+(negocio&&!/[.?!]$/.test(a.dataset.wa)?'.':'')+(negocio?` Mi negocio es ${negocio}.`:'')));ligas();
const SIN=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(SIN){R.classList.add('sinmov');$('#pausa').hidden=true}
let quieto=SIN;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

// Letras sueltas. --n es el turno de cada letra. Los textos van con textContent: el nombre lo escribe la visita.
function letras(el,t){el.textContent='';[...t].forEach((c,n)=>{const i=document.createElement('i');i.textContent=c;i.style.setProperty('--n',n);el.append(i)})}
function pinta(el,estilo,t){el.className='pal '+estilo;if(estilo==='fir')el.textContent=t;else letras(el,t);el.style.animationName='none';el.offsetWidth;el.style.animationName=''}
$$('[data-l]').forEach(e=>{const t=e.textContent;e.setAttribute('aria-label',t);letras(e,t)});
// Mide con todo quieto y deja la palabra lo más grande que quepa
function cabe(el,W,H){el.style.fontSize='100px';el.style.setProperty('animation','none');
 const w=el.offsetWidth,h=el.offsetHeight,k=Math.min(W/w,H/h);el.style.animation='';el.style.fontSize=100*k+'px';return[w*k,h*k]}

// ===== Chispas: los mismos trazos del logo, volando =====
const ch=$('#chispas'),cg=ch.getContext('2d');let bri=[],listo=false,cerca=true;setTimeout(()=>listo=true,1500);
function estalla(x,y,n=26){if(SIN||quieto)return;const vacio=!bri.length;for(let k=0;k<n;k++){const a=k/n*6.283+Math.random()*.4,v=5+Math.random()*11;bri.push({x,y,a,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:12+Math.random()*24,t:1,c:['#D4FF3A','#fff','#120E12'][k%3]})}if(vacio)vuelan()}
function vuelan(){const W=ch.clientWidth,H=ch.clientHeight,dp=Math.min(devicePixelRatio||1,2);if(ch.width!==Math.round(W*dp)||ch.height!==Math.round(H*dp)){ch.width=Math.round(W*dp);ch.height=Math.round(H*dp)}
 cg.setTransform(dp,0,0,dp,0,0);cg.clearRect(0,0,W,H);cg.lineCap='round';
 bri=bri.filter(b=>b.t>0);bri.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.93;b.vy=b.vy*.93+.16;b.t-=.024;const l=b.l*b.t;cg.strokeStyle=b.c;cg.lineWidth=7*b.t+1;cg.beginPath();cg.moveTo(b.x,b.y);cg.lineTo(b.x+Math.cos(b.a)*l,b.y+Math.sin(b.a)*l);cg.stroke()});
 if(bri.length)requestAnimationFrame(vuelan)}
$('.hero').addEventListener('pointerdown',e=>{const z=$('.hero').getBoundingClientRect();estalla(e.clientX-z.left,e.clientY-z.top)});

// ===== HACEMOS: las letras se abren junto al cursor y las demás ceden el lugar =====
const hl=[...$('#hac').children],an=hl.map(()=>80);let px=null;
$('.hero').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')px=e.clientX/innerWidth});$('.hero').addEventListener('pointerleave',()=>px=null);
function mideHac(){const h=$('#hac');hl.forEach(i=>i.style.fontStretch='80%');h.style.fontSize='100px';h.style.width='max-content';const w=h.offsetWidth;h.style.width='';h.style.fontSize=(h.parentNode.clientWidth)/w*97+'px'}
function abreHac(t){if(cerca&&!quieto&&!document.hidden){const c=px===null?.5+.5*Math.sin(t/1500):px,g=hl.map((_,n)=>Math.exp(-(((n+.5)/hl.length-c)**2)/.035)),m=g.reduce((a,b)=>a+b)/g.length;
  hl.forEach((i,n)=>{const v=Math.min(150,Math.max(50,80+(g[n]-m)*62));an[n]+=(v-an[n])*.14;i.style.fontStretch=an[n].toFixed(1)+'%'})}requestAnimationFrame(abreHac)}
if(!SIN)requestAnimationFrame(abreHac);

// ===== Portada: cada servicio con su letra =====
const SERV=[['est','VIDEOS'],['foc','Fotos'],['bri','Posts'],['sub1','PLANES'],['fir','Invitaciones'],['pix','Páginas']];
let sn=0;
function servicio(n){sn=n%SERV.length;const[e,t]=SERV[sn],p=$('#pal'),L=$('.lienzo');pinta(p,e,t);
 const W=L.clientWidth-6,H=Math.min(innerHeight*(innerWidth<821?.26:.31),340);const[w,h]=cabe(p,W*(e==='est'?.91:.95),H);
 const s=$('#sel').style;s.width=Math.min(W,w*(e==='est'?1.05:1)+W*.04)+'px';s.height=h+16+'px';if(listo&&!SIN)setTimeout(()=>{const r=$('#sel').getBoundingClientRect(),z=$('.hero').getBoundingClientRect();if(cerca)estalla(r.right-z.left,r.bottom-z.top,14)},520)}
document.fonts.ready.then(()=>{mideHac();servicio(0);demo();hoyo(-1)});
// Las letras se piden desde el principio para que ninguna aparezca con otra fuente
['900 20px Anybody','20px Abril','20px Bagel','20px Anton','20px Pinyon','20px Silk'].forEach(f=>document.fonts.load(f).then(()=>{mideHac();servicio(sn);demo();hoyo(-1)}));
if(!SIN)setInterval(()=>{if(!quieto&&cerca&&!document.hidden)servicio(sn+1)},2700);

// ===== Cinta: se acelera con el scroll =====
const RAYO='<svg viewBox="0 0 100 100"><path d="M72 50H96M50 72V96M28 50H4M50 28V4M64 64L74 74M36 64L26 74M36 36L26 26M64 36L74 26" stroke="currentColor" stroke-width="11" stroke-linecap="round"/></svg>';
function cinta(){const vuelta=['Videos','Fotos','Posts','Planes','Invitaciones','Páginas'].map((t,n)=>`<span class="c${n}">${t}${RAYO}</span>`).join('');
$('#cinta').innerHTML=vuelta.repeat(4);
 // Su nombre se cuela entre los servicios
 if(negocio)$$('#cinta .c0,#cinta .c3').forEach(e=>e.firstChild.textContent=negocio)}
cinta();
let cx=0,vel=0,ys=scrollY;
function corre(){const d=scrollY-ys;ys=scrollY;vel+=(d-vel)*.12;
 if(!quieto&&!document.hidden){const w=$('#cinta').scrollWidth/4;cx=(cx+1.3+Math.abs(vel)*.35)%w;$('#cinta').style.transform=`translateX(${-cx}px) skewX(${lim(vel*-.35,-16,16)}deg)`}
 requestAnimationFrame(corre)}
if(!SIN)corre();

// ===== Video dentro de las letras: el lienzo negro lleva un hoyo con forma de palabra =====
const cv=$('#hoyo'),cc=cv.getContext('2d');let pv=-2;
const FR=[['que'],['se'],['detengan.',1],['Que'],['lo'],['vean'],['completo.',1],['Que'],['te'],['escriban.',1]];
$('#sub').innerHTML=FR.map(([t,k])=>`<span${k?' class="k"':''}>${t==='que'?'Que':t}</span>`).join(' ');
const GR=[[0,3],[3,7],[7,10]];
function hoyo(p){if(p>=0&&p===pv)return;if(p<0)p=Math.max(0,pv);pv=p;
 const W=cv.clientWidth,H=cv.clientHeight,dp=Math.min(devicePixelRatio||1,2);
 if(cv.width!==Math.round(W*dp)||cv.height!==Math.round(H*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)}
 const z=SIN?0:lim(p/.45);cc.setTransform(dp,0,0,dp,0,0);cc.globalCompositeOperation='source-over';cc.clearRect(0,0,W,H);
 cv.style.visibility=z>=1?'hidden':'';
 if(z<1){cc.fillStyle='#120E12';cc.fillRect(0,0,W,H);
  const L=W<H*.9?['VI','DEO']:['VIDEO'];cc.font='400 100px Anton, Impact, sans-serif';cc.textBaseline='alphabetic';
  const AL=87,m=Math.max(...L.map(t=>cc.measureText(t).width));let f=(W-40)/m*100;f=Math.min(f,(H-150)/(L.length*AL*1.08)*100);
  const alto=f*AL/100,paso=alto*1.08,y0=(H-(paso*(L.length-1)+alto))/2+alto;
  cc.font=`400 ${f}px Anton, Impact, sans-serif`;
  // Se entra por el palo de la I, que es macizo
  const x0=(W-cc.measureText(L[0]).width)/2,ix=x0+cc.measureText('V').width+cc.measureText('I').width/2,iy=y0-alto/2;
  const k=Math.exp(z*z*Math.log(Math.max(W,H)*2.6/(f*.16))),q=lim(z*1.6);
  cc.translate(ix+(W/2-ix)*q,iy+(H/2-iy)*q);cc.scale(k,k);cc.translate(-ix,-iy);
  cc.globalCompositeOperation='destination-out';L.forEach((t,n)=>cc.fillText(t,(W-cc.measureText(t).width)/2,y0+paso*n))}
 const s=lim((p-.5)/.42),g=p<.5?-1:Math.min(2,Math.floor(s*3)),u=s*3-g;
 [...$('#sub').children].forEach((e,n)=>{const G=GR[g],en=G&&n>=G[0]&&n<G[1];e.style.display=en?'':'none';e.classList.toggle('on',!!en&&u>=(n-G[0])/(G[1]-G[0])*.55)});
 $('#cab').style.transform=`scaleX(${p})`;$('#tc').textContent='00:'+String(Math.floor(p*14)).padStart(2,'0')}

// ===== Todo lo que depende del scroll =====
const X=[-190,-98,0,98,190];$$('#mazo img').forEach((e,n)=>{e.style.setProperty('--x',X[n]);e.style.setProperty('--r',X[n]*.085)});
function escena(){const H=innerHeight,c=$('.cine').getBoundingClientRect();
 if(c.top<H&&c.bottom>0)hoyo(SIN?0:lim(-c.top/(c.height-H)));
 const ar=$('.arma').getBoundingClientRect();if(ar.top<H&&ar.bottom>0){const p=SIN?1:lim(-(ar.top-68)/(ar.height-H)),P=$('#post').style,f=(a,b)=>{const x=lim((p-a)/(b-a));return(x*x*(3-2*x)).toFixed(3)};
  P.setProperty('--a',f(.1,.3));P.setProperty('--b',f(.34,.46));P.setProperty('--c',f(.5,.68));P.setProperty('--d',f(.7,.78));P.setProperty('--e',f(.82,.9));
  const k=[0,.2,.4,.56,.82].filter(x=>p>=x).length;[...$('#pasos').children].forEach((e,n)=>{e.classList.toggle('ya',n<k);e.classList.toggle('ult',n===k-1)})}
 if(!SIN)$$('.salto').forEach(e=>{const y=e.parentNode.getBoundingClientRect().bottom;e.style.setProperty('--s',(lim((H*1.02-y)/(H*.8))**1.4).toFixed(3))});
 if(!SIN){const m=$('#mazo').getBoundingClientRect();$('#mazo').style.setProperty('--a',(lim((H-m.top)/(H*.75),.1)*Math.min(1,m.width/560)).toFixed(3));
  const f=$('.foco').getBoundingClientRect();$('.foco').style.setProperty('--d',((1-lim((H-f.top)/(H*.62)))*70+3).toFixed(1)+'px')}
 else $('#mazo').style.setProperty('--a',Math.min(1,$('#mazo').clientWidth/560));
 // En celular no hay cursor: la fila que va por el centro se estira sola
 if(matchMedia('(hover:none)').matches)$$('.fila').forEach(e=>{const r=e.getBoundingClientRect();e.classList.toggle('va',r.top<H*.62&&r.bottom>H*.38)})}
let pend=0;const pide=()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;escena()})};
addEventListener('scroll',pide,{passive:true});
let ancho=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ancho){ancho=innerWidth;mideHac();servicio(sn);demo()}hoyo(-1);pide()});
// Solo se descargan los videos que se ven: tres en computadora, uno en celular
let enCine=false;const toca=()=>$$('.tres video').forEach(v=>{if(!enCine||quieto||!v.offsetWidth)return v.pause();if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})});
const verV=new IntersectionObserver(([e])=>{enCine=e.isIntersecting;toca()},{rootMargin:'300px'});verV.observe($('.cine'));
// Fuera de pantalla las letras se detienen, para no gastar batería
const lejos=new IntersectionObserver(E=>E.forEach(e=>{e.target.classList.toggle('lejos',!e.isIntersecting);if(e.target.id==='inicio')cerca=e.isIntersecting}),{rootMargin:'80px'});
$$('main>section').forEach(s=>lejos.observe(s));
$('#pausa').onclick=()=>{quieto=!quieto;R.classList.toggle('quieto',quieto);$('#pausa').setAttribute('aria-pressed',quieto);$('#pausa').setAttribute('aria-label',quieto?'Reanudar animaciones':'Pausar animaciones');toca()};

// ===== Trabajos =====
$('#reels').innerHTML=[['Cocos Los Marces','cocos'],['Carnicería San Carlos','sancarlos'],['Cocinas y Más','cocinas']].map(([n,f])=>`<div class="reel"><video src="m/${f}.mp4" poster="m/${f}.jpg" preload="none" playsinline aria-label="Video de ${n}"></video><button type="button" aria-label="Ver el video de ${n}">${n}<svg viewBox="0 0 24 24" fill="#120E12" aria-hidden="true"><path d="M3 1.5v21L22 12z"/></svg></button></div>`).join('');
$$('.reel').forEach(c=>{const v=c.querySelector('video');c.querySelector('button').onclick=()=>{$$('.reel video').forEach(o=>o!==v&&o.pause());v.controls=true;c.classList.add('on');v.play().catch(()=>{});v.focus()};v.onended=()=>{v.controls=false;c.classList.remove('on')}});
// La promo se quita sola al terminar el 31 de diciembre, hora de Sonora
$('#promo').hidden=new Date()>=new Date('2027-01-01T00:00:00-07:00');

// ===== PLANES: los precios se cambian aquí =====
const PLAN=[['Domina',3990,'Nos encargamos de todo. Tú atiendes tu negocio.',16,8,20,['Publicamos y contestamos comentarios y mensajes','Facebook, Instagram y TikTok','Configuramos tus anuncios (la inversión va aparte)','Reporte cada 15 días']],
['Crece',2490,'Publicar cada semana sin que tú lo hagas.',12,4,12,['Publicamos y contestamos comentarios y mensajes','Facebook, Instagram y TikTok','Reporte mensual']],
['Impulso',1490,'Tu contenido listo para que tú lo subas.',8,2,4,['Textos y hashtags para cada pieza','Facebook e Instagram']]];
$('#seg').innerHTML=PLAN.map((p,n)=>`<button type="button" data-n="${n}">${p[0]}</button>`).join('');
const col='<div><span>'+[...'0123456789'].map(d=>`<u>${d}</u>`).join('')+'</span></div>';
$('#odo').innerHTML='<div>$</div>'+col+'<div>,</div>'+col+col+col;
let actual=0;function plan(n){actual=n;const[a,c,t,p,r,h,inc]=PLAN[n];$$('#seg button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n));$('#pt').textContent=t;
 const d=String(c);$$('#odo span').forEach((e,k)=>e.style.transform=`translateY(${-d[k]*10}%)`);$('#odo').setAttribute('aria-label','$'+c.toLocaleString('en-US'));
 $('#inc').innerHTML=inc.map(x=>`<li>${x}</li>`).join('');$('#pq').textContent='Quiero '+a;$('#pq').dataset.wa=`Hola Chispa, me interesa el plan ${a}.`;ligas();
 $('#cuenta').innerHTML=`<span><b>${p}</b>posts</span><span><b>${r}</b>reels</span><span><b>${h}</b>historias</span>`;
 const F=[...'P'.repeat(p)+'R'.repeat(r)+'H'.repeat(h)];$('#fichas').innerHTML=F.map((x,k)=>`<i class="f${x}" style="--n:${k};--g:${k%2?70:-70}deg">${x}</i>`).join('')}
$('#seg').onclick=e=>{const n=e.target.dataset.n;if(n)plan(+n)};plan(0);

// ===== Invitación y entradas en pantalla =====
const sobre=$('#sobre');const abre=v=>{sobre.classList.toggle('ab',v);sobre.setAttribute('aria-expanded',v);sobre.setAttribute('aria-label',v?'Cerrar la invitación de ejemplo':'Abrir la invitación de ejemplo')};
sobre.onclick=()=>abre(!sobre.classList.contains('ab'));
const entra=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;entra.unobserve(e.target);
 if(e.target===sobre)abre(true);else if(e.target.id==='fichas')plan(actual);else if(e.target.id==='web')teclea();else e.target.classList.add('ya')}),{threshold:.55});
[sobre,$('.firma'),$('#fichas'),$('#web')].forEach(e=>entra.observe(e));
function teclea(){if(SIN||quieto)return;const e=$('#web'),t='Páginas web';e.setAttribute('aria-label',t);let n=0;const k=setInterval(()=>{e.textContent=t.slice(0,++n);if(n>=t.length)clearInterval(k)},95)}

// ===== Tu nombre en movimiento =====
const MODO=[['Se estira','est'],['Brinca','bri'],['Se enfoca','foc'],['Se firma','fir'],['Se teclea','pix']],QUE=[['Un video','un video'],['Un plan','un plan mensual'],['Una invitación','una invitación web'],['Un logo','un logo animado']];
let mo=0,qu=0;
function demo(){const t=$('#nom').value.trim()||'Tu negocio',d=$('#demo'),T=$('#tab');pinta(d,MODO[mo][1],t);cabe(d,T.clientWidth*(mo?.9:.8),T.clientHeight*.7);
 $('#modos').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===mo));$('#quiero').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===qu));
 const v=$('#nom').value.trim(),m=`Hola Chispa, quiero ${QUE[qu][1]}${v?` para ${v}`:''}. Me gustó la letra que ${MODO[mo][0].toLowerCase()}. ¿Me cotizan?`;$('#msg').textContent=m;$('#send').href=wa(m)}
$('#modos').innerHTML=MODO.map((m,n)=>`<button type="button" data-n="${n}">${m[0]}</button>`).join('');$('#quiero').innerHTML=QUE.map((m,n)=>`<button type="button" data-n="${n}">${m[0]}</button>`).join('');
$('#modos').onclick=e=>{const n=e.target.dataset.n;if(n){mo=+n;demo()}};$('#quiero').onclick=e=>{const n=e.target.dataset.n;if(n){qu=+n;demo()}};
// El nombre se escribe una vez y cambia toda la página
function nombra(v,de){negocio=v.trim();['#neg','#nom'].forEach(s=>{if(s!==de)$(s).value=v});$('#telnom').textContent=negocio;cinta();ligas();demo()}
$('#nom').oninput=()=>nombra($('#nom').value,'#nom');$('#neg').oninput=()=>nombra($('#neg').value,'#neg');

// ===== El gancho: su anuncio en 7 segundos =====
// giro, primera frase, segunda frase, botón
const AD=[['Comida','¿Ya comiste?','Se te va a antojar','Pide hoy'],['Belleza','¿Y ese brillo?','Hoy te toca a ti','Aparta tu cita'],['Gym','¿Otra vez el lunes?','Mejor empieza hoy','Ven a entrenar'],['Tienda','¿Ya viste lo nuevo?','Lo vas a querer','Ven por el tuyo'],['Servicios','¿Te urge?','Nosotros lo resolvemos','Llámanos hoy'],['Evento','¿Ya apartaste la fecha?','Va a haber fiesta','Confirma tu lugar']];
$('#giro').innerHTML=AD.map((a,n)=>`<option value="${n}">${a[0]}</option>`).join('');
const dlg=$('#anuncio'),ad=$('#ad');let relojes=[],au=null,sal=null,mudo=false;
function palabras(el,t){el.textContent='';t.split(' ').forEach((p,n)=>{const s=document.createElement('span');s.textContent=p;s.style.setProperty('--n',n);if(n)el.append(' ');el.append(s)})}
// Parte el nombre en renglones parecidos, hasta tres, y cada uno llena el ancho
function renglones(el,t,est,W,H){const ps=t.split(/\s+/),k=Math.min(3,ps.length),R=[];const meta=t.length/k;ps.forEach(p=>{const u=R[R.length-1];if(!u||(u.length+p.length/2>meta&&R.length<k))R.push(p);else R[R.length-1]=u+' '+p});
 el.textContent='';R.forEach((r,n)=>{const d=document.createElement('div');el.append(d);d.className='pal '+est;est==='est'?letras(d,r):d.textContent=r;cabe(d,W*(est==='est'?.82:1),H/R.length);d.style.animationDelay=.25+n*.15+'s'})}
function ritmo(){if(mudo)return;try{au=au||new AudioContext();au.resume();sal=au.createGain();sal.gain.value=.5;sal.connect(au.destination);const t0=au.currentTime+.06;
  const golpe=(t,f,g,d)=>{const o=au.createOscillator(),v=au.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(42,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(sal);o.start(t);o.stop(t+d)};
  const nota=(t,f,d)=>{const o=au.createOscillator(),v=au.createGain();o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.11,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(sal);o.start(t);o.stop(t+d)};
  const rb=au.createBuffer(1,au.sampleRate*.12,au.sampleRate),c=rb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length)**3;
  const plato=(t,g)=>{const s=au.createBufferSource(),v=au.createGain();s.buffer=rb;v.gain.value=g;s.connect(v).connect(sal);s.start(t)};
  const M=[220,220,330,262,220,294,330,392];for(let n=0;n<28;n++){const t=t0+n*.25;if(n%2===0)golpe(t,170,.9,.22);if(n%4===2)plato(t,.5);plato(t+.125,.13);if(n<26)nota(t,M[n%8]/(n%4?1:2),.17)}
  golpe(t0+7,220,1,.6);nota(t0+7,440,.7);nota(t0+7,554,.7)}catch(e){}}
function calla(){relojes.forEach(clearTimeout);relojes=[];if(sal){sal.disconnect();sal=null}}
function acaba(){dlg.classList.add('acabo');const f=$('#fin').offsetHeight,h=ad.offsetHeight,H=dlg.clientHeight;dlg.style.setProperty('--fh',f+'px');dlg.style.setProperty('--fk',lim((H-f-36)/h,.2,1).toFixed(3))}
function corta(n){[...ad.querySelectorAll('.es')].forEach((e,k)=>{e.classList.toggle('va',k===n);e.classList.toggle('fue',k===n-1)})}
function anuncia(){calla();const[,g,l,b]=AD[$('#giro').value],t=negocio||'Tu negocio';if(!dlg.open){dlg.showModal();dlg.focus()}dlg.classList.remove('acabo');ad.classList.remove('toca');corta(-1);
 const W=ad.clientWidth,H=ad.clientHeight;palabras($('#a1'),g);palabras($('#a3'),l);[['#a1',.2],['#a3',.17]].forEach(([s,k])=>{const e=$(s),m=Math.max(...[...e.children].map(x=>{e.style.fontSize='100px';return x.offsetWidth}));e.style.fontSize=Math.min(W*k,H*.2,W*.84/m*100)+'px'});
 $('#a5').textContent=b;renglones($('#a2'),t,'est',W*.9,H*.56);renglones($('#a4'),t,'sub1',W*.8,H*.4);ad.offsetWidth;
 if(SIN){corta(3);acaba();return}
 ritmo();ad.classList.add('toca');[[0,0],[1500,1],[3500,2],[5000,3]].forEach(([ms,n])=>relojes.push(setTimeout(()=>corta(n),ms)));relojes.push(setTimeout(acaba,7300))}
$('#gancho').onsubmit=e=>{e.preventDefault();$('#neg').blur();if(!negocio){$('#neg').focus();$('#neg').placeholder='Escribe el nombre aquí';return}anuncia()};
$('#otra').onclick=anuncia;$('#cierra').onclick=()=>dlg.close();dlg.onclose=()=>{calla();corta(-1)};
$('#mudo').onclick=()=>{mudo=!mudo;$('#mudo').setAttribute('aria-pressed',mudo);$('#mudo').setAttribute('aria-label',mudo?'Poner sonido':'Quitar sonido');if(sal)sal.gain.value=mudo?0:.5};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({v:$('#nom').value,mo,qu}));hot?.ready?.(d=>{if(d?.v!==undefined){mo=d.mo;qu=d.qu;nombra(d.v)}});
demo();escena();
}
