{
// ============================================================
//  LOS PRECIOS SE CAMBIAN AQUÍ. La página los usa en todos lados.
// ============================================================
const FIN = new Date('2027-01-01T00:00:00-07:00');           // cuándo se acaba la oferta
const VIDEO = {normal: 300, oferta: 199};                    // un video promocional
const PAQUETE = {4: {normal: 1090, oferta: 675}, 8: {normal: 1990, oferta: 1290}, 12: {normal: 2790, oferta: 1790}};
const TIPOS = [
  ['Promocional', 'Guion, voz, tu logo animado y tus productos recortados. Hasta 35 segundos.', 'promo'],
  ['Reel editado', 'Tus clips con gancho, subtítulos, música y efectos. Hasta 30 segundos.', 249],
  ['Animado', 'Personajes y escenarios creados para tu marca, con guion y voz. Hasta 60 segundos.', 599]];
const POSTS = [
  ['Publicación', 'Tu foto editada, con tu logo, tu texto y tus colores.', 120],
  ['Carrusel', 'Hasta 7 láminas para explicar, comparar o enseñar tu lista de precios.', 249]];
const WEB = [
  ['Página web', 'Para que te encuentren y te pidan sin preguntar todo por mensaje.', 'Desde $2,490'],
  ['Logo animado', 'Tu logo de siempre con movimiento, o una marca desde cero.', 'Se cotiza']];
const PLANES = [
  ['Impulso', 1490, 'Te lo damos listo y tú lo subes.', 8, 2, 4, ['Textos y hashtags para cada pieza', 'Facebook e Instagram']],
  ['Crece', 2490, 'Nosotros publicamos y contestamos.', 12, 4, 12, ['Contestamos comentarios y mensajes', 'Facebook, Instagram y TikTok', 'Reporte cada mes']],
  ['Domina', 3990, 'Lo de Crece, con el doble de video y tus anuncios.', 12, 8, 16, ['Configuramos tus anuncios (la inversión va aparte)', 'Facebook, Instagram y TikTok', 'Reporte cada 15 días']]];
/* Trabajos, el más nuevo primero. Para agregar uno: sube m/NOMBRE.mp4 y m/NOMBRE.jpg y ponlo hasta arriba. */
const TRABAJOS = [['Reto Reyes', 'Entrenador', 'reto'], ['Cocinas y Más', 'Animado', 'cocinas2'], ['Carnicería San Carlos', 'Promocional', 'sancarlos'], ['Style Store', 'Animado', 'style'], ['Reyes Boxing', 'Gimnasio de box', 'reyes'], ['Ludwig Academia de Artes', 'Animado', 'ludwig'], ['Cocinas y Más', 'En cámara', 'estudio'], ['Little by Little', 'Escuela de inglés', 'little'], ['Danzzar Studio', 'Academia de danza', 'danzzar'], ['Cocos Los Marces', 'Nueva sucursal', 'cocos']];
/* Ideas: giro, primera frase, lo que sigue, lo que cierra, video de ejemplo y de quién es */
const IDEAS = [
  ['Comida', 'Dijiste que nomás ibas a pedir uno.', 'El platillo de cerca, recién servido, y el precio en grande.', 'Cómo pedir por WhatsApp y dónde están.', 'cocos', 'Cocos Los Marces'],
  ['Belleza', '“Nomás las puntas”, dijo.', 'El antes, el proceso en segundos y la vuelta al espejo.', 'Tu lista de servicios y el botón para agendar.', 'style', 'Style Store'],
  ['Gym', '¿Qué pretexto traes hoy?', 'Gente real entrenando y tu horario encima.', 'Primera clase o visita, con tu dirección.', 'reyes', 'Reyes Boxing'],
  ['Escuela', 'Hace un mes no sabía ni una palabra.', 'Lo que un alumno ya puede hacer, contado con humor.', 'Fecha de inscripción y a qué número escribir.', 'little', 'Little by Little'],
  ['Tienda', 'Entré por una cosa y salí con cinco.', 'Tus productos entran uno por uno, con su precio.', 'Apártalo por WhatsApp.', 'style', 'Style Store'],
  ['Casa', '¿Y eso cuánto cuesta?', 'De qué depende el precio, explicado sin rodeos.', 'Pide tu cotización con una foto de tu espacio.', 'cocinas2', 'Cocinas y Más'],
  ['Mascotas', 'Llegó enojado. Se fue presumiendo.', 'El baño, el corte y la cara que pone al final.', 'Aparta su cita por WhatsApp.', 'danzzar', 'Danzzar Studio'],
  ['Consultorio', 'Ya van tres veces que dices “mañana saco la cita”.', 'Qué revisan, cuánto tardan y qué te llevas.', 'Días, horario y botón para agendar.', 'ludwig', 'Ludwig Academia de Artes']];
const DUDAS = [
  ['¿Lo veo antes de pagar?', 'Sí. Te mandamos la muestra con marca de agua. Cuando la apruebas y pagas, te llega limpia y lista para publicar.'],
  ['¿En cuánto tiempo lo entregan?', 'Un video o una publicación suelta, entre 48 y 72 horas desde que nos mandas tu material. En los paquetes tú eliges si salen uno, dos o tres por semana.'],
  ['¿Cómo se paga?', 'Con transferencia, depósito en OXXO o efectivo. Los planes se pagan mes a mes.'],
  ['¿Y si quiero cambios?', 'Cada pieza incluye una ronda de cambios. En los planes ves todo antes de que se publique.'],
  ['¿Qué necesitan de mí?', 'Fotos o videos de tu negocio, tu logo y tus precios o promociones. Si no tienes buen material, lo vemos contigo.'],
  ['¿Dónde lo puedo publicar?', 'Donde quieras y las veces que quieras. Cuando lo pagas, es para tu negocio.'],
  ['¿Tengo que darles mi contraseña?', 'No. Nos agregas como administradores desde Meta Business y nos quitas cuando quieras.'],
  ['¿Trabajan con negocios de otras ciudades?', 'Sí. Todo se hace en línea y por WhatsApp.']];

// ===== base =====
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,NAVI=R.classList.contains('navi'),REYES=R.classList.contains('reyes');
const pesos=n=>'$'+n.toLocaleString('en-US'),wa=t=>'https://wa.me/526442107795?text='+encodeURIComponent(t);
const oferta=()=>new Date()<FIN;
let negocio='';const conNombre=t=>t+(negocio?` Mi negocio es ${negocio}.`:'');
const ligas=()=>$$('[data-wa]').forEach(a=>a.href=wa(conNombre(a.dataset.wa)));
const SIN=matchMedia('(prefers-reduced-motion: reduce)').matches;let quieto=SIN;
const abre=(a,t)=>{a.dataset.wa=t;a.href=wa(conNombre(t))};

// ===== videos de muestra: solo corren cuando se ven =====
const ver=new IntersectionObserver(E=>E.forEach(({target:v,isIntersecting:si})=>{v.cerca=si;mueve(v)}),{threshold:.25});
const mueve=v=>{if(v.cerca&&!quieto){if(!v.src&&v.dataset.v)v.src='v-'+v.dataset.v+'.mp4';v.play().catch(()=>{})}else v.pause()};
const LOOPS=$$('.tel video');LOOPS.forEach(v=>{v.muted=true;ver.observe(v)});

// ===== regalo =====
const rg=$('#regalo');
if(oferta()){rg.hidden=false;const c=$('#caja');
  const destapa=()=>{rg.classList.add('ab');c.setAttribute('aria-expanded','true')};c.onclick=destapa;if(SIN)destapa();
  // si nadie lo toca, se abre solo cuando lleva un rato a la vista
  let k;const mira=new IntersectionObserver(([e])=>{clearTimeout(k);if(e.isIntersecting)k=setTimeout(()=>{destapa();mira.disconnect()},2600)},{threshold:.5});mira.observe(rg);
  const dos=n=>String(n).padStart(2,'0');
  const tic=()=>{const f=FIN-Date.now(),s=Math.floor(f/1000);if(f<=0){clearInterval(rj);rg.hidden=true;pintaPrecios();return}const d=Math.floor(s/86400);$('#reloj').textContent='Quedan '+(d?d+(d===1?' día, ':' días, '):'')+dos(Math.floor(s/3600)%24)+':'+dos(Math.floor(s/60)%60)+':'+dos(s%60)};
  const rj=setInterval(tic,1000);setTimeout(tic)}

// ===== ideas por giro =====
let gi=0;function idea(n){gi=n;const[g,h,p,c,v,q]=IDEAS[n];[...$('#giros').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
  $('#ih').textContent=h;$('#ip').innerHTML=`<li><b>Después</b><span></span></li><li><b>Para cerrar</b><span></span></li>`;const s=$('#ip').querySelectorAll('span');s[0].textContent=p;s[1].textContent=c;
  $('#ic').textContent=`El video de ejemplo es de ${q}.`;const el=$('#iv');if(el.dataset.v!==v){el.dataset.v=v;el.poster=`v-${v}.jpg`;el.removeAttribute('src');mueve(el)}
  abre($('#iw'),`Hola Chispa, tengo un negocio de ${g.toLowerCase()} y me gustó la idea que empieza con: ${h} Quiero mi muestra.`)}
$('#giros').innerHTML=IDEAS.map(([g],n)=>`<button type="button" data-n="${n}">${g}</button>`).join('');
$('#giros').onclick=e=>{const n=e.target.dataset.n;if(n){idea(+n);e.target.scrollIntoView({block:'nearest',inline:'center',behavior:SIN?'auto':'smooth'})}};idea(0);

// ===== trabajos =====
$('#reels').innerHTML=TRABAJOS.map(([n,t,f])=>`<div class="reel"><div class="v"><video src="m/${f}.mp4" poster="m/${f}.jpg" preload="none" playsinline></video><button type="button" aria-label="Ver el video de ${n}, ${t}"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M2 1v20L20 11z"/></svg></button></div><p>${n}<small>${t}</small></p></div>`).join('');
$$('.reel').forEach(c=>{const v=c.querySelector('video');c.querySelector('button').onclick=()=>{$$('.reel video').forEach(o=>o!==v&&o.pause());v.controls=true;c.classList.add('on');v.play().catch(()=>{});v.focus()};v.onended=()=>{v.controls=false;c.classList.remove('on')}});
const pasa=d=>$('#reels').scrollBy({left:d*Math.min(500,innerWidth*.7),behavior:SIN?'auto':'smooth'});$('#ant').onclick=()=>pasa(-1);$('#sig').onclick=()=>pasa(1);
$('#reels').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){if(e.target.tagName==='VIDEO')return;e.preventDefault();pasa(e.key==='ArrowRight'?1:-1)}};

// ===== precios =====
const renglon=([n,d,p],msg)=>`<a data-wa="${msg(n)}" href="#" target="_blank" rel="noopener"><strong>${n}</strong><b>${typeof p==='number'?pesos(p):p}</b><span>${d}</span></a>`;
let cu=4;const CHIS='<svg viewBox="0 0 22 22"><path d="M4 2v18L19 11z"/></svg>';
const DIAS={1:[4],4:[3,10,17,24],8:[1,4,8,11,15,18,22,25],12:[1,3,5,8,10,12,15,17,19,22,24,26]},RITMO={1:'Lo publicas el día que más te convenga.',4:'Uno por semana durante un mes.',8:'Dos por semana durante un mes.',12:'Tres por semana durante un mes.'};
function cuantos(n){cu=n;const of=oferta(),p=n===1?VIDEO:PAQUETE[n],hoy=of?p.oferta:p.normal,suelto=(of?VIDEO.oferta:VIDEO.normal)*n;
  [...$('#cuantos').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
  $('#mes').innerHTML=Array.from({length:28},(_,i)=>DIAS[n].includes(i)?`<i class="si">${CHIS}</i>`:'<i></i>').join('');$('#ritmo').textContent=RITMO[n];
  $('#tn').textContent=n===1?'1 video promocional':`${n} videos promocionales`;$('#tt').textContent=pesos(hoy);$('#ts').textContent=of?pesos(p.normal):'';$('#ts').hidden=!of;
  $('#tc').textContent=n===1?(of?'Precio hasta el 31 de diciembre.':'Con una ronda de cambios.'):`Cada video te sale en ${pesos(Math.round(hoy/n))}. Te ahorras ${pesos(suelto-hoy)} contra pedirlos sueltos.`;
  $('#tw').textContent=n===1?'Quiero mi video':`Quiero los ${n} videos`;abre($('#tw'),n===1?`Hola Chispa, quiero un video promocional en ${pesos(hoy)}.`:`Hola Chispa, quiero el paquete de ${n} videos en ${pesos(hoy)}.`)}
$('#cuantos').innerHTML=[1,4,8,12].map(n=>`<button type="button" data-n="${n}">${n}</button>`).join('');$('#cuantos').onclick=e=>{const n=e.target.dataset.n;if(n)cuantos(+n)};
function pintaPrecios(){const of=oferta();
  $('#tipos').innerHTML=TIPOS.map(([n,d,p])=>renglon([n,d,p==='promo'?(of?`<s>${pesos(VIDEO.normal)}</s>${pesos(VIDEO.oferta)}`:pesos(VIDEO.normal)):p],x=>`Hola Chispa, quiero un video ${x.toLowerCase()}.`)).join('');
  $('#lposts').innerHTML=POSTS.map(r=>renglon(r,x=>`Hola Chispa, quiero ${x==='Carrusel'?'un carrusel':'una publicación'} para mi negocio.`)).join('');
  $('#lweb').innerHTML=WEB.map(r=>renglon(r,x=>`Hola Chispa, quiero cotizar ${x==='Página web'?'una página web':'un logo animado'}.`)).join('');
  $('#planes').innerHTML=PLANES.map(([n,c,t,p,v,h,inc])=>`<article class="plan"><h3>${n}</h3><p>${t}</p><p class="pr">${pesos(c)} <small>al mes</small></p><div class="piezas"><div><b>${p}</b>publicaciones</div><div><b>${v}</b>videos</div><div><b>${h}</b>historias</div></div><ul>${inc.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" data-wa="Hola Chispa, me interesa el plan ${n}." href="#" target="_blank" rel="noopener">Quiero ${n}</a></article>`).join('');
  cuantos(cu);ligas()}
pintaPrecios();
const TABS=$$('#tabs button');function tab(id,foco){TABS.forEach(b=>{const si=b.id==='tab-'+id;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=!si;if(si&&foco){b.focus();b.scrollIntoView({block:'nearest',inline:'center'})}})}
TABS.forEach((b,k)=>{b.onclick=()=>tab(b.id.slice(4));b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();tab(TABS[(k+d+TABS.length)%TABS.length].id.slice(4),true)}}});tab('videos');
// Los links viejos de Instagram siguen funcionando: #planes, #fotos, #videos, #invitaciones
const lleva=()=>{const h=location.hash.slice(1),t={planes:'planes',fotos:'posts',posts:'posts',videos:'videos',tambien:'web',web:'web'}[h];if(t){tab(t);$('#precios').scrollIntoView()}else if(h==='invitaciones')location.href='https://fpyolq.github.io/si-voy/'};addEventListener('hashchange',lleva);if(location.hash)setTimeout(lleva,60);

// ===== ayudante: dos preguntas =====
const gd=$('#guia'),PR={
  inicio:['¿Qué quieres lograr?',[['Que me conozcan','cuanto'],['Vender algo en especial','especial'],['Tener mis redes al día sin hacerlo yo','redes'],['Que me pidan sin preguntar tanto','r:web']]],
  cuanto:['¿Cada cuánto quieres publicar video?',[['Una vez, para probar','r:1'],['Cada semana','r:4'],['Dos o tres veces por semana','r:12']]],
  especial:['¿Ya tienes videos grabados?',[['Sí, tengo clips','r:reel'],['Solo fotos','r:1'],['Nada todavía','r:animado']]],
  redes:['¿Quién sube el contenido?',[['Yo lo subo','r:Impulso'],['Súbanlo ustedes','r:Crece'],['Ustedes, y también mis anuncios','r:Domina']]]};
function pregunta(k){const o=$('#go');o.textContent='';if(k.startsWith('r:'))return respuesta(k.slice(2));const[t,ops]=PR[k];$('#gt').textContent=t;ops.forEach(([x,s])=>{const b=document.createElement('button');b.type='button';b.textContent=x;b.onclick=()=>pregunta(s);o.append(b)});o.firstChild.focus()}
function respuesta(r){const o=$('#go'),of=oferta();let t,d,m,ir;
  if(+r){const n=+r,p=(n===1?VIDEO:PAQUETE[n])[of?'oferta':'normal'];t=n===1?'Un video promocional':`El paquete de ${n} videos`;d=`${pesos(p)}. ${RITMO[n]}`;m=n===1?`Hola Chispa, quiero un video promocional en ${pesos(p)}.`:`Hola Chispa, quiero el paquete de ${n} videos en ${pesos(p)}.`;ir=()=>{tab('videos');cuantos(n)}}
  else if(r==='web'){t='Una página web';d='Desde $2,490, con tus productos y botón para pedir por WhatsApp.';m='Hola Chispa, quiero cotizar una página web.';ir=()=>tab('web')}
  else if(r==='reel'||r==='animado'){const x=TIPOS[r==='reel'?1:2];t=r==='reel'?'Un reel editado':'Un video animado';d=`${pesos(x[2])}. ${x[1]}`;m=`Hola Chispa, quiero ${r==='reel'?'un reel editado con mis clips':'un video animado'}.`;ir=()=>tab('videos')}
  else{const x=PLANES.find(p=>p[0]===r);t='El plan '+r;d=`${pesos(x[1])} al mes. ${x[3]} publicaciones, ${x[4]} videos y ${x[5]} historias. ${x[2]}`;m=`Hola Chispa, me interesa el plan ${r}.`;ir=()=>tab('planes')}
  $('#gt').textContent=t;const p=document.createElement('p'),a=document.createElement('a'),b=document.createElement('button');p.textContent=d;a.className='btn';a.target='_blank';a.rel='noopener';a.textContent='Pedirlo por WhatsApp';abre(a,m);b.type='button';b.textContent='Ver el detalle';b.onclick=()=>{gd.close();ir();$('#precios').scrollIntoView()};o.append(p,a,b);a.focus()}
$('#ayuda').onclick=()=>{gd.showModal();pregunta('inicio')};$('#gx').onclick=()=>gd.close();gd.onclick=e=>{if(e.target===gd)gd.close()};

// ===== dudas, barra de abajo y pausa =====
$('#faq').innerHTML=DUDAS.map(([q,a],n)=>`<details${n?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
let enHero=true,enPie=false;const barra=()=>$('#barra').classList.toggle('ve',!enHero&&!enPie);
new IntersectionObserver(([e])=>{enHero=e.isIntersecting;R.classList.toggle('lejos',!enHero);barra()}).observe($('.hero'));new IntersectionObserver(([e])=>{enPie=e.isIntersecting;barra()}).observe($('footer'));
$('#pausa').hidden=SIN;$('#pausa').onclick=()=>{quieto=!quieto;R.classList.toggle('quieto',quieto);$('#pausa').textContent=quieto?'Reanudar movimiento':'Pausar movimiento';$('#pausa').setAttribute('aria-pressed',quieto);LOOPS.forEach(mueve)};
ligas();
// Lo que usa creador.js. El nombre que escriben viaja en todos los mensajes.
window.CHISPA={$,$$,wa,SIN,nombra:v=>{negocio=v.trim();ligas()},quieto:()=>quieto};

// ============================================================
//  Navidad: se quita sola el 7 de enero
// ============================================================
if(NAVI){const TAU=Math.PI*2,LUZ=['#F2C14E','#FFFFFF','#E5404E'],azar=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
  $('.logo').insertAdjacentHTML('beforeend','<svg class="gorro" viewBox="0 0 64 52" aria-hidden="true"><path d="M10 38C12 16 28 4 44 8c8 2 12 10 11 20-4-7-8-9-13-9 4 6 7 12 8 19z" fill="#D92B3A"/><rect x="5" y="34" width="50" height="14" rx="7" fill="#fff"/><circle cx="55" cy="29" r="8" fill="#fff"/></svg>');
  // serie de luces del encabezado: se mece al bajar
  const L=document.createElement('div');L.className='luces';L.setAttribute('aria-hidden','true');$('header').append(L);let aL=0;
  function luces(){const W=innerWidth;if(W===aL)return;aL=W;const n=Math.max(3,Math.round(W/230)),w=W/n;let d='M0 1',f='',k=0;for(let i=0;i<n;i++){const x=i*w;d+=`Q${x+w/2} 30 ${x+w} 1`;for(const u of[.14,.38,.62,.86]){const px=x+w*u,py=(1-u)**2+60*u*(1-u)+u*u;f+=`<g class="foco-l" style="--n:${k}"><rect x="${px-2.5}" y="${py-1}" width="5" height="5" rx="1" fill="#08251B"/><path d="M${px} ${py+3}c6 4 7 12 0 17c-7-5-6-13 0-17z" fill="${LUZ[k++%3]}"/></g>`}}
    L.innerHTML=`<svg width="${W}" height="44" viewBox="0 0 ${W} 44"><path d="${d}" fill="none" stroke="#08251B" stroke-width="2"/>${f}</svg>`}
  luces();let y0=scrollY,al=0;addEventListener('scroll',()=>{if(quieto)return;const d=Math.max(-24,Math.min(24,(scrollY-y0)*.6));y0=scrollY;L.style.setProperty('--g',d+'deg');clearTimeout(al);al=setTimeout(()=>L.style.setProperty('--g','0deg'),90)},{passive:true});
  // nieve, solo en la portada
  const nv=$('#nieve'),ng=nv.getContext('2d');let NW=0,NH=0,F=[],nieva=true;
  function mideN(){const d=Math.min(devicePixelRatio||1,1.5);NW=nv.clientWidth;NH=nv.clientHeight;nv.width=NW*d;nv.height=NH*d;ng.setTransform(d,0,0,d,0,0);const n=NW<821?34:80;F=Array.from({length:n},(_,i)=>({x:azar(i),y:azar(i+99),r:1.2+azar(i+7)*2.8,v:.0005+azar(i+31)*.0011,f:i}))}
  function copos(t){ng.clearRect(0,0,NW,NH);ng.fillStyle='#fff';F.forEach(o=>{ng.globalAlpha=.35+.55*azar(o.f+3);ng.beginPath();ng.arc(o.x*NW+Math.sin(t/1500+o.f)*18,o.y*NH,o.r,0,TAU);ng.fill()})}
  function cae(t){if(nieva&&!quieto&&!document.hidden){F.forEach(o=>{o.y+=o.v;if(o.y>1.03){o.y=-.03;o.x=Math.random()}});copos(t)}requestAnimationFrame(cae)}
  mideN();copos(0);new IntersectionObserver(([e])=>nieva=e.isIntersecting).observe(nv);if(!SIN)requestAnimationFrame(cae);
  // árbol de letras: se gira con el dedo y al tocarlo prende
  const hoy=new Date(Date.now()-252e5);$('#fiestas').hidden=false;$('#anio').textContent=hoy.getUTCFullYear()+(hoy.getUTCMonth()===11?1:0);
  const cv=$('#arbol'),g=cv.getContext('2d'),TX='VIDEOS·REELS·PUBLICACIONES·PLANES·PÁGINAS·LOGOS·',N=190,P=Array.from({length:N},(_,i)=>{const u=Math.sqrt((i+4)/(N+4));return{u,a:u*8.2*TAU,c:TX[i%TX.length],i}});let W=0,H=0,giro=0,vel=.3,luz=.15,cerca=false,anda=false,antes=0,sx=null,movio=0;
  function mide(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
  function pinta(t){g.clearRect(0,0,W,H);const a0=H*.76,top=H*.13,rad=Math.min(W*.44,a0*.43);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5C3A24';g.beginPath();g.roundRect(W/2-rad*.09,top+a0,rad*.18,H*.07,5);g.fill();
    P.map(p=>{const a=p.a+giro,z=Math.cos(a);return{p,z,x:W/2+Math.sin(a)*rad*p.u,y:top+a0*p.u+z*rad*p.u*.16}}).sort((a,b)=>a.z-b.z).forEach(({p,z,x,y})=>{const k=(z+1)/2,s=(H*.034+H*.018*p.u)*(.62+k*.5);
      if(p.c==='·'||p.i%7===5){const q=Math.max((.5+.5*Math.sin(t*2.6+p.i*1.7))*.55,luz);g.globalAlpha=.3+.7*k;g.fillStyle=LUZ[p.i%3];const r=s*(.24+.16*q);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();if(q>.4){g.globalAlpha=(q-.35)*.5*k;g.beginPath();g.arc(x,y,r*2.6,0,TAU);g.fill()}g.globalAlpha=1;return}
      g.font=`${s*1.18}px Archivo,"Arial Black"`;g.fillStyle=k<.4?'#2B6B53':k<.7?'#6FA88F':'#E3F0E8';g.save();g.translate(x,y);g.scale(Math.max(.16,Math.abs(z)),1);g.fillText(p.c,0,0);g.restore()});
    g.save();g.translate(W/2,top+a0*.05);g.rotate(Math.sin(t*1.3)*.12);const e=H*.055*(1+luz*.25);g.strokeStyle='#F2C14E';g.lineCap='round';g.lineWidth=e*.22;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU;g.moveTo(Math.cos(a)*e*.42,Math.sin(a)*e*.42);g.lineTo(Math.cos(a)*e,Math.sin(a)*e)}g.stroke();g.restore()}
  function corre(a){if(!cerca||SIN){anda=false;return}const d=Math.min(.05,(a-antes)/1000||0);antes=a;if(!quieto&&!document.hidden){giro+=vel*d;vel+=(.3-vel)*d*1.3;luz=Math.max(.15,luz-d*.22);pinta(a/1000)}requestAnimationFrame(corre)}
  cv.onpointerdown=e=>{sx=e.clientX;movio=0};cv.onpointermove=e=>{if(sx===null)return;const d=e.clientX-sx;sx=e.clientX;movio+=Math.abs(d);giro+=d*.008;vel=d*.35;if(quieto)pinta(1)};cv.onpointerup=()=>{if(sx!==null&&movio<6){luz=1;vel=4;if(quieto)pinta(1)}sx=null};cv.onpointercancel=cv.onpointerleave=()=>sx=null;
  new IntersectionObserver(([e])=>{cerca=e.isIntersecting;if(cerca&&!anda&&!SIN){anda=true;antes=performance.now();requestAnimationFrame(corre)}},{rootMargin:'60px'}).observe(cv);
  addEventListener('resize',()=>{luces();mideN();copos(0);mide();pinta(1)});mide();pinta(1);document.fonts.load('40px Archivo','VÁ').then(()=>pinta(1));
  // música: cumbia con la melodía de Jingle Bells (1857, dominio público). Solo suena si la prenden.
  const bm=$('#musica'),au=new Audio();au.preload='none';au.src='m/navidad.mp3';au.loop=true;au.volume=.55;let suena=false;
  const rot=t=>{bm.textContent=t||(suena?'Quitar música':'Ponle música');bm.setAttribute('aria-pressed',suena)};
  bm.onclick=()=>{suena=!suena;if(suena)au.play().then(()=>rot()).catch(()=>{suena=false;rot('No cargó, toca otra vez')});else{au.pause();rot()}};
  const calla=()=>{if(!suena)return;const o=document.hidden||document.querySelector('dialog[open]')||$$('.reel video').some(v=>!v.paused);o?au.pause():au.play().catch(()=>{})};
  ['play','pause','ended'].forEach(e=>document.addEventListener(e,x=>x.target.closest&&x.target.closest('.reel')&&calla(),true));document.addEventListener('visibilitychange',calla);$$('dialog').forEach(d=>new MutationObserver(calla).observe(d,{attributes:true,attributeFilter:['open']}));
  $('#neg').placeholder='Tacos Beto, asada a $25, navideño y con nieve'}

// ============================================================
//  Día de Reyes: del 1 al 6 de enero. Se quita solo el 7.
// ============================================================
if(REYES){const TAU=Math.PI*2,azar=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
  $('.logo').insertAdjacentHTML('beforeend','<svg class="gorro corona" viewBox="0 0 64 46" aria-hidden="true"><path d="M6 42 3 11l15 13L32 3l14 21 15-13-3 31z" fill="#F2C14E"/><circle cx="3" cy="9" r="4" fill="#F2C14E"/><circle cx="32" cy="4" r="4" fill="#F2C14E"/><circle cx="61" cy="9" r="4" fill="#F2C14E"/><rect x="6" y="35" width="52" height="8" rx="2" fill="#E0A82E"/></svg>');
  // cielo de la portada: estrellas que titilan y la estrella que guía
  const nv=$('#nieve'),g=nv.getContext('2d');let NW=0,NH=0,F=[],ve=true;
  function mide(){const d=Math.min(devicePixelRatio||1,1.5);NW=nv.clientWidth;NH=nv.clientHeight;nv.width=NW*d;nv.height=NH*d;g.setTransform(d,0,0,d,0,0);const n=NW<821?44:110;F=Array.from({length:n},(_,i)=>({x:azar(i),y:azar(i+99)*.78,r:.7+azar(i+7)*1.6,f:azar(i+3)*TAU,v:.6+azar(i+31)*1.7,o:azar(i+5)>.8}))}
  function cielo(t){g.clearRect(0,0,NW,NH);F.forEach(o=>{g.globalAlpha=.22+.62*(.5+.5*Math.sin(t/1000*o.v+o.f));g.fillStyle=o.o?'#F2C14E':'#fff';g.beginPath();g.arc(o.x*NW,o.y*NH,o.r,0,TAU);g.fill()});
    const ch=NW<821,x=NW*(ch?.87:.94),y=ch?40:70,r=(ch?15:22)*(1+.07*Math.sin(t/650)),h=g.createRadialGradient(x,y,0,x,y,r*5);h.addColorStop(0,'rgba(242,193,78,.5)');h.addColorStop(1,'rgba(242,193,78,0)');g.globalAlpha=1;g.fillStyle=h;g.beginPath();g.arc(x,y,r*5,0,TAU);g.fill();
    g.fillStyle='#FFE9A8';g.beginPath();for(let k=0;k<16;k++){const a=k*TAU/16-TAU/4,q=k%2?r*.24:k===8?r*3.4:k%8===0?r*2:k%4===0?r*1.5:r*.7;g[k?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}
  function anda(t){if(ve&&!quieto&&!document.hidden)cielo(t);requestAnimationFrame(anda)}
  mide();cielo(0);new IntersectionObserver(([e])=>ve=e.isIntersecting).observe(nv);if(!SIN)requestAnimationFrame(anda);addEventListener('resize',()=>{mide();cielo(0)});
  // la rosca: ocho rebanadas, una trae el monito
  const sec=$('#rosca'),sv=$('#roscav'),di=$('#suerte'),ot=$('#otrarosca'),N=8,ATE=['#D6263C','#2E9E5B','#F2C14E','#F7EFE2'],gr=a=>a*Math.PI/180,pt=(a,rx,ry)=>(Math.cos(gr(a))*rx).toFixed(1)+' '+(Math.sin(gr(a))*ry).toFixed(1);let cual=0,abiertas=0;
  function hornea(){cual=Math.floor(Math.random()*N);abiertas=0;di.textContent='';ot.hidden=true;let s='<ellipse cx="6" cy="16" rx="188" ry="132" fill="#000" opacity=".22"/>';
    for(let i=0;i<N;i++){const a0=i*45+1.6-90,a1=(i+1)*45-1.6-90,am=(a0+a1)/2,c=ATE[i%4],mx=Math.cos(gr(am))*124,my=Math.sin(gr(am))*82;
      s+=`<g class="reb" data-i="${i}" role="button" tabindex="0" aria-label="Rebanada ${i+1}" style="--dx:${(Math.cos(gr(am))*30).toFixed(1)}px;--dy:${(Math.sin(gr(am))*24).toFixed(1)}px"><path class="pan" d="M${pt(a0,178,126)}A178 126 0 0 1 ${pt(a1,178,126)}L${pt(a1,74,44)}A74 44 0 0 0 ${pt(a0,74,44)}Z" fill="#D8923F" stroke="#A9652A" stroke-width="3" stroke-linejoin="round"/><path d="M${pt(a0+4,164,114)}A164 114 0 0 1 ${pt(a1-4,164,114)}" fill="none" stroke="#F0BE76" stroke-width="9" stroke-linecap="round" opacity=".75"/><rect x="-11" y="-30" width="22" height="60" rx="10" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="2" transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${(am+90).toFixed(1)})"/><circle cx="${(mx*.74).toFixed(1)}" cy="${(my*.74).toFixed(1)}" r="3.4" fill="#FFF7E8"/><circle cx="${(mx*1.2).toFixed(1)}" cy="${(my*1.2).toFixed(1)}" r="3" fill="#FFF7E8"/><g class="monito" transform="translate(${(mx*.86).toFixed(1)} ${(my*.86).toFixed(1)})"><ellipse cx="0" cy="6" rx="9" ry="13" fill="#fff" stroke="#C9C2B4" stroke-width="2"/><circle cx="0" cy="-11" r="8" fill="#fff" stroke="#C9C2B4" stroke-width="2"/></g></g>`}
    sv.innerHTML=s}
  function parte(e){const r=e.target.closest&&e.target.closest('.reb');if(!r||r.classList.contains('ab'))return;r.classList.add('ab');abiertas++;const si=+r.dataset.i===cual;
    if(si){r.querySelector('.monito').classList.add('ve');di.textContent='¡Te salió el monito! Te tocan los tamales el 2 de febrero.';ot.hidden=false}
    else if(sv.querySelector('.monito.ve'))di.textContent='Esa ya no traía nada. El monito ya salió.';
    else di.textContent=['Sin monito. Prueba otra rebanada.','Nada por aquí. ¿Otra?','Te salvaste. ¿Le sigues?'][abiertas%3]}
  sv.addEventListener('click',parte);sv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();parte(e)}});ot.onclick=hornea;hornea();sec.hidden=false;
  $('#neg').placeholder='Tacos Beto, asada a $25, con estrellas'}
}
