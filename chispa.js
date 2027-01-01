{
// ============================================================
//  LO QUE OFRECE CHISPA. Los precios no van aquí: se mandan por WhatsApp.
// ============================================================
const TIPOS = [
  ['Promocional', 'Guion, voz, tu logo animado y tus productos recortados. Hasta 35 segundos.'],
  ['Reel editado', 'Tus clips con gancho, subtítulos, música y efectos. Hasta 30 segundos.'],
  ['Animado', 'Personajes y escenarios creados para tu marca, con guion y voz. Hasta 60 segundos.']];
const POSTS = [
  ['Publicación', 'Tu foto editada, con tu logo, tu texto y tus colores.'],
  ['Carrusel', 'Hasta 7 láminas para explicar, comparar o enseñar varios productos.']];
const WEB = [
  ['Página web', 'Para que te encuentren y te pidan sin preguntar todo por mensaje.'],
  ['Logo animado', 'Tu logo de siempre con movimiento, o una marca desde cero.']];
const PLANES = [
  ['Impulso', 'Te lo damos listo y tú lo subes.', 8, 2, 4, ['Textos y hashtags para cada pieza', 'Facebook e Instagram']],
  ['Crece', 'Nosotros publicamos y contestamos.', 12, 4, 12, ['Contestamos comentarios y mensajes', 'Facebook, Instagram y TikTok', 'Reporte cada mes']],
  ['Domina', 'Lo de Crece, con el doble de video y tus anuncios.', 12, 8, 16, ['Configuramos tus anuncios (la inversión va aparte)', 'Facebook, Instagram y TikTok', 'Reporte cada 15 días']]];
const PAQUETES = [
  ['Paquete 1', '6 piezas listas para publicar.', 2, 3, 1],
  ['Paquete 2', '10 piezas listas para publicar.', 3, 5, 2]];
/* Trabajos, el más nuevo primero. Para agregar uno: sube m/NOMBRE.mp4 y m/NOMBRE.jpg y ponlo hasta arriba.
   Opinión del cliente (solo si es real, copiada tal cual y con su permiso): va como 4.º dato, y quién la dijo como 5.º.
   Ejemplo: ['Negocio', 'Tipo de video', 'archivo', 'Lo que escribió el cliente', 'Nombre, del negocio'] */
const TRABAJOS = [['Politha', 'Roscas de Reyes', 'politha'], ['MC Panadería', 'Pan artesanal', 'mc'], ['Reto Reyes', 'Entrenador', 'reto'], ['Cocinas y Más', 'Animado', 'cocinas2'], ['Carnicería San Carlos', 'Promocional', 'sancarlos'], ['Style Store', 'Animado', 'style'], ['Reyes Boxing', 'Gimnasio de box', 'reyes'], ['Ludwig Academia de Artes', 'Animado', 'ludwig'], ['Cocinas y Más', 'En cámara', 'estudio'], ['Little by Little', 'Escuela de inglés', 'little'], ['Danzzar Studio', 'Academia de danza', 'danzzar'], ['Cocos Los Marces', 'Nueva sucursal', 'cocos']];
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
  ['¿Cuánto cuesta?', 'Depende de lo que necesites. Escríbenos por WhatsApp y te mandamos el total, en pesos o en dólares, antes de empezar.'],
  ['¿En cuánto tiempo lo entregan?', 'Un video o una publicación suelta, entre 48 y 72 horas desde que nos mandas tu material. En los paquetes tú eliges si salen uno, dos o tres por semana.'],
  ['¿Cómo se paga?', 'En México, con transferencia, depósito en OXXO o efectivo. En Estados Unidos, en dólares, con una transferencia ACH desde tu banco. Los planes se pagan mes a mes.'],
  ['¿Y si quiero cambios?', 'Cada pieza incluye una ronda de cambios. En los planes ves todo antes de que se publique.'],
  ['¿Qué necesitan de mí?', 'Fotos o videos de tu negocio, tu logo y tus precios o promociones. Si no tienes buen material, lo vemos contigo.'],
  ['¿Dónde lo puedo publicar?', 'Donde quieras y las veces que quieras. Cuando lo pagas, es para tu negocio.'],
  ['¿Tengo que darles mi contraseña?', 'No. Nos agregas como administradores desde Meta Business y nos quitas cuando quieras.'],
  ['¿Trabajan con negocios de otras ciudades?', 'Sí, en México y en Estados Unidos. Todo se hace en línea y por WhatsApp.']];

// ===== base =====
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,NAVI=R.classList.contains('navi'),REYES=R.classList.contains('reyes');
const wa=t=>'https://wa.me/526442107795?text='+encodeURIComponent(t);
let negocio='';const conNombre=t=>t+(negocio?` Mi negocio es ${negocio}.`:'');
const ligas=()=>$$('[data-wa]').forEach(a=>a.href=wa(conNombre(a.dataset.wa)));
const SIN=matchMedia('(prefers-reduced-motion: reduce)').matches;let quieto=SIN;
const abre=(a,t)=>{a.dataset.wa=t;a.href=wa(conNombre(t))};

// ===== videos de muestra: solo corren cuando se ven =====
const ver=new IntersectionObserver(E=>E.forEach(({target:v,isIntersecting:si})=>{v.cerca=si;mueve(v)}),{threshold:.25});
const mueve=v=>{if(v.cerca&&!quieto){if(!v.src&&v.dataset.v)v.src='v-'+v.dataset.v+'.mp4';v.play().catch(()=>{})}else v.pause()};
const LOOPS=$$('.tel video');LOOPS.forEach(v=>{v.muted=true;ver.observe(v)});

// ===== ideas por giro =====
let gi=0;function idea(n){gi=n;const[g,h,p,c,v,q]=IDEAS[n];[...$('#giros').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
  $('#ih').textContent=h;$('#ip').innerHTML=`<li><b>Después</b><span></span></li><li><b>Para cerrar</b><span></span></li>`;const s=$('#ip').querySelectorAll('span');s[0].textContent=p;s[1].textContent=c;
  $('#ic').textContent=`El video de ejemplo es de ${q}.`;const el=$('#iv');if(el.dataset.v!==v){el.dataset.v=v;el.poster=`v-${v}.jpg`;el.removeAttribute('src');mueve(el)}
  abre($('#iw'),`Hola Chispa, tengo un negocio de ${g.toLowerCase()} y me gustó la idea que empieza con: ${h} Quiero mi muestra.`)}
$('#giros').innerHTML=IDEAS.map(([g],n)=>`<button type="button" data-n="${n}">${g}</button>`).join('');
$('#giros').onclick=e=>{const n=e.target.dataset.n;if(n){idea(+n);e.target.scrollIntoView({block:'nearest',inline:'center',behavior:SIN?'auto':'smooth'})}};idea(0);

// ===== trabajos =====
$('#reels').innerHTML=TRABAJOS.map(([n,t,f,o,q])=>`<div class="reel"><div class="v"><video src="m/${f}.mp4" poster="m/${f}.jpg" preload="none" playsinline></video><button type="button" aria-label="Ver el video de ${n}, ${t}"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M2 1v20L20 11z"/></svg></button></div><p>${n}<small>${t}</small></p>${o?`<blockquote>“${o}”<cite>${q||n}</cite></blockquote>`:''}</div>`).join('');
$$('.reel').forEach(c=>{const v=c.querySelector('video');c.querySelector('button').onclick=()=>{$$('.reel video').forEach(o=>o!==v&&o.pause());v.controls=true;c.classList.add('on');v.play().catch(()=>{});v.focus()};v.onended=()=>{v.controls=false;c.classList.remove('on')}});
const pasa=d=>$('#reels').scrollBy({left:d*Math.min(500,innerWidth*.7),behavior:SIN?'auto':'smooth'});$('#ant').onclick=()=>pasa(-1);$('#sig').onclick=()=>pasa(1);
$('#reels').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){if(e.target.tagName==='VIDEO')return;e.preventDefault();pasa(e.key==='ArrowRight'?1:-1)}};

// ===== qué hacemos =====
const renglon=([n,d],msg)=>`<a data-wa="${msg(n)}" href="#" target="_blank" rel="noopener"><strong>${n}</strong><b class="pp">Pedir precio</b><span>${d}</span></a>`;
const CHIS='<svg viewBox="0 0 22 22"><path d="M4 2v18L19 11z"/></svg>';
const DIAS={1:[4],4:[3,10,17,24],8:[1,4,8,11,15,18,22,25],12:[1,3,5,8,10,12,15,17,19,22,24,26]},RITMO={1:'Lo publicas el día que más te convenga.',4:'Uno por semana durante un mes.',8:'Dos por semana durante un mes.',12:'Tres por semana durante un mes.'};
function cuantos(n){[...$('#cuantos').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
  $('#mes').innerHTML=Array.from({length:28},(_,i)=>DIAS[n].includes(i)?`<i class="si">${CHIS}</i>`:'<i></i>').join('');$('#ritmo').textContent=RITMO[n];$('#tt').textContent=n===1?'1 video':`${n} videos`;
  abre($('#tw'),n===1?'Hola Chispa, quiero el precio de un video promocional para mi negocio.':`Hola Chispa, quiero el precio del paquete de ${n} videos.`)}
$('#cuantos').innerHTML=[1,4,8,12].map(n=>`<button type="button" data-n="${n}">${n}</button>`).join('');$('#cuantos').onclick=e=>{const n=e.target.dataset.n;if(n)cuantos(+n)};
$('#tipos').innerHTML=TIPOS.map(r=>renglon(r,x=>`Hola Chispa, quiero el precio de un video ${x.toLowerCase()}.`)).join('');
$('#lposts').innerHTML=POSTS.map(r=>renglon(r,x=>`Hola Chispa, quiero el precio de ${x==='Carrusel'?'un carrusel':'una publicación'} para mi negocio.`)).join('');
$('#lweb').innerHTML=WEB.map(r=>renglon(r,x=>`Hola Chispa, quiero el precio de ${x==='Página web'?'una página web':'un logo animado'}.`)).join('');
$('#planes').innerHTML=PLANES.map(([n,t,p,v,h,inc])=>`<article class="plan"><h3>${n}</h3><p>${t}</p><div class="piezas"><div><b>${p}</b>publicaciones</div><div><b>${v}</b>videos</div><div><b>${h}</b>historias</div></div><ul>${inc.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" data-wa="Hola Chispa, quiero el precio del plan ${n}." href="#" target="_blank" rel="noopener">Pedir precio de ${n}</a></article>`).join('');
// paquetes que combinan reels, publicaciones e historias; el tercero se arma a la medida
const PZ=[['reel','reels'],['publicación','publicaciones'],['historia','historias']],dice=v=>{const p=v.map((n,k)=>n?n+' '+PZ[k][n===1?0:1]:'').filter(Boolean);return p.length>1?p.slice(0,-1).join(', ')+' y '+p[p.length-1]:p[0]||''};
$('#paquetes').innerHTML=PAQUETES.map(([n,t,...v])=>`<article class="plan"><h3>${n}</h3><p>${t}</p><div class="piezas rp">${v.map((x,k)=>`<div><b>${x}</b>${PZ[k][x===1?0:1]}</div>`).join('')}</div><a class="btn" data-wa="Hola Chispa, quiero el precio del paquete de ${dice(v)}." href="#" target="_blank" rel="noopener">Pedir precio</a></article>`).join('')
  +`<article class="plan"><h3>A tu medida</h3><p>Tú dices cuántas piezas quieres.</p><div class="suma">${PZ.map((z,k)=>`<div><span>${z[1][0].toUpperCase()+z[1].slice(1)}</span><button type="button" data-k="${k}" data-d="-1" aria-label="Menos ${z[1]}">−</button><b id="pm${k}" aria-live="polite"></b><button type="button" data-k="${k}" data-d="1" aria-label="Más ${z[1]}">+</button></div>`).join('')}</div><a class="btn" id="pmw" href="#" target="_blank" rel="noopener">Pedir precio</a></article>`;
const MIO=[1,1,1];function medida(){MIO.forEach((n,k)=>$('#pm'+k).textContent=n);const a=$('#pmw'),hay=MIO.some(Boolean);a.classList.toggle('no',!hay);a.setAttribute('aria-disabled',!hay);a.textContent=hay?'Pedir precio':'Elige al menos una pieza';abre(a,hay?`Hola Chispa, quiero el precio de un paquete de ${dice(MIO)}.`:'Hola Chispa, quiero armar un paquete a mi medida.')}
$('#paquetes').onclick=e=>{const b=e.target.closest('[data-d]');if(b){const k=+b.dataset.k;MIO[k]=Math.max(0,Math.min(12,MIO[k]+ +b.dataset.d));medida()}};medida();
cuantos(4);
// el aviso de ejemplo usa el trabajo más nuevo
$('#avn').textContent=TRABAJOS[0][0]+'. Échale un vistazo.';$('#avi').src='m/'+TRABAJOS[0][2]+'.jpg';
const TABS=$$('#tabs button');function tab(id,foco){TABS.forEach(b=>{const si=b.id==='tab-'+id;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=!si;if(si&&foco){b.focus();b.scrollIntoView({block:'nearest',inline:'center'})}})}
TABS.forEach((b,k)=>{b.onclick=()=>tab(b.id.slice(4));b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();tab(TABS[(k+d+TABS.length)%TABS.length].id.slice(4),true)}}});tab('videos');
// Los links viejos siguen funcionando: #planes, #paquetes, #fotos, #videos, #precios, #usa, #invitaciones
const lleva=()=>{const h=location.hash.slice(1),t={planes:'planes',paquetes:'paquetes',fotos:'posts',posts:'posts',videos:'videos',tambien:'web',web:'web',precios:'videos',usa:'videos',eeuu:'videos'}[h];if(t){tab(t);$('#servicios').scrollIntoView()}else if(h==='invitaciones')location.href='https://chispastudiomx.com/si-voy/'};addEventListener('hashchange',lleva);if(location.hash)setTimeout(lleva,60);

// ===== ayudante: dos preguntas =====
const gd=$('#guia'),PR={
  inicio:['¿Qué quieres lograr?',[['Que me conozcan','cuanto'],['Vender algo en especial','especial'],['Tener mis redes al día sin hacerlo yo','redes'],['Que me pidan sin preguntar tanto','r:web']]],
  cuanto:['¿Cada cuánto quieres publicar video?',[['Una vez, para probar','r:1'],['Cada semana','r:4'],['Dos o tres veces por semana','r:12']]],
  especial:['¿Ya tienes videos grabados?',[['Sí, tengo clips','r:reel'],['Solo fotos','r:1'],['Nada todavía','r:animado']]],
  redes:['¿Quién sube el contenido?',[['Yo lo subo','r:Impulso'],['Súbanlo ustedes','r:Crece'],['Ustedes, y también mis anuncios','r:Domina']]]};
function pregunta(k){const o=$('#go');o.textContent='';if(k.startsWith('r:'))return respuesta(k.slice(2));const[t,ops]=PR[k];$('#gt').textContent=t;ops.forEach(([x,s])=>{const b=document.createElement('button');b.type='button';b.textContent=x;b.onclick=()=>pregunta(s);o.append(b)});o.firstChild.focus()}
function respuesta(r){const o=$('#go');let t,d,m,ir;
  if(+r){const n=+r;t=n===1?'Un video promocional':`El paquete de ${n} videos`;d=`${RITMO[n]} Con guion, voz, tu logo animado y tus productos.`;m=n===1?'Hola Chispa, quiero el precio de un video promocional para mi negocio.':`Hola Chispa, quiero el precio del paquete de ${n} videos.`;ir=()=>{tab('videos');cuantos(n)}}
  else if(r==='web'){t='Una página web';d='Con tus productos y botón para pedir por WhatsApp.';m='Hola Chispa, quiero el precio de una página web.';ir=()=>tab('web')}
  else if(r==='reel'||r==='animado'){const x=TIPOS[r==='reel'?1:2];t=r==='reel'?'Un reel editado':'Un video animado';d=x[1];m=`Hola Chispa, quiero el precio de ${r==='reel'?'un reel editado con mis clips':'un video animado'}.`;ir=()=>tab('videos')}
  else{const x=PLANES.find(p=>p[0]===r);t='El plan '+r;d=`Cada mes: ${x[2]} publicaciones, ${x[3]} videos y ${x[4]} historias. ${x[1]}`;m=`Hola Chispa, quiero el precio del plan ${r}.`;ir=()=>tab('planes')}
  $('#gt').textContent=t;const p=document.createElement('p'),a=document.createElement('a'),b=document.createElement('button');p.textContent=d;a.className='btn';a.target='_blank';a.rel='noopener';a.textContent='Pedir precio';abre(a,m);b.type='button';b.textContent='Ver el detalle';b.onclick=()=>{gd.close();ir();$('#servicios').scrollIntoView()};o.append(p,a,b);a.focus()}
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
  // ===== la rosca: ocho rebanadas, una trae el monito =====
  function rosca(sv,di,ot){
    const TAU=Math.PI*2,N=8,RX=146,RY=100,W=78,M=360,f=n=>n.toFixed(1),az=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
    // la rosca es ovalada: se mide por su largo para que las rebanadas y los adornos queden parejos
    const P=t=>[RX*Math.sin(t),-RY*Math.cos(t)],TA=[0];for(let k=1;k<=M;k++){const a=P((k-1)/M*TAU),b=P(k/M*TAU);TA[k]=TA[k-1]+Math.hypot(b[0]-a[0],b[1]-a[1])}
    const L=TA[M],en=(s,d)=>{s=((s%L)+L)%L;let a=0,b=M;while(b-a>1){const m=(a+b)>>1;TA[m]<=s?a=m:b=m}const t=(a+(s-TA[a])/(TA[b]-TA[a]))/M*TAU,[x,y]=P(t),nx=x/RX/RX,ny=y/RY/RY,h=Math.hypot(nx,ny);return[x+nx/h*d,y+ny/h*d,Math.atan2(ny,nx)*180/Math.PI,nx/h,ny/h]};
    const tramo=(s0,s1,d)=>{let o='',i='';for(let k=0;k<=12;k++){const s=s0+(s1-s0)*k/12,a=en(s,d),b=en(s,-d);o+=(k?'L':'M')+f(a[0])+' '+f(a[1]);i='L'+f(b[0])+' '+f(b[1])+i}return o+i+'Z'};
    const aro=(c,w,x,y,e)=>`<ellipse rx="${RX}" ry="${RY}" fill="none" stroke="${c}" stroke-width="${w}"${x||y?` transform="translate(${x} ${y})"`:''}${e||''}/>`;
    // adornos: costra de azúcar, ates, higo y cerezas, atravesados como en la panadería
    const en0=(s,d)=>{const a=en(s,d);return`translate(${f(a[0])} ${f(a[1])}) rotate(${f(a[2])})`};
    const mancha=p=>{const m=(a,b)=>f((a[0]+b[0])/2)+' '+f((a[1]+b[1])/2),n=p.length;let d='M'+m(p[n-1],p[0]);for(let k=0;k<n;k++)d+='Q'+f(p[k][0])+' '+f(p[k][1])+' '+m(p[k],p[(k+1)%n]);return d+'Z'};
    const costra=(s,k)=>{const c=mancha([[-37,0],[-33,-11],[-19,-14.5],[0,-14],[19,-14.5],[33,-11],[37,0],[33,11],[19,14.5],[0,14],[-19,14.5],[-33,11]].map(([x,y],q)=>[x+(az(k*13+q)-.5)*3.4,y+(az(k*7+q+20)-.5)*3.4]));let g='';
      for(let q=0;q<7;q++){const x=-26+az(k*3+q)*50,y=-8+az(k*11+q+5)*15,u=3+az(q+k)*4;g+=`M${f(x)} ${f(y)}l${f(u)} ${f(2.5-az(q)*5)}l${f(u*.8)} ${f(az(q+2)*5-2.5)}`}
      return`<g transform="${en0(s,0)}"><path d="${c}" fill="#4A2208" opacity=".3" transform="translate(2 2.5)"/><path d="${c}" fill="url(#rk-cos)" stroke="#DDBE8C" stroke-width="1.1"/><path d="${g}" fill="none" stroke="#D3B27C" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>${[0,1,2,3,4,5,6,7,8,9].map(q=>`<circle cx="${f(-29+az(k*9+q)*58)}" cy="${f(-9.5+az(k*5+q+40)*19)}" r="${f(.7+az(q+k)*.9)}" fill="${q%4?'#fff':'#F1DDB2'}"/>`).join('')}</g>`};
    const ate=(s,c)=>`<g transform="${en0(s,0)}"><rect x="-30" y="-5.5" width="64" height="15" rx="7.5" fill="#4A2208" opacity=".3"/><rect x="-32" y="-7.5" width="64" height="15" rx="7.5" fill="url(#rk-${c})" stroke="rgba(60,10,10,.35)" stroke-width="1"/><path d="M-25 -3.2H20" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".5"/><path d="M24 -3.2h2.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".5"/></g>`;
    const higo=s=>[-17,15].map((d,q)=>`<g transform="${en0(s+(q?5:-4),d)} rotate(${q?25:-20})"><ellipse cx="1.5" cy="2" rx="13" ry="10" fill="#3A1A08" opacity=".3"/><ellipse rx="13" ry="10" fill="#6B2D4A"/><ellipse rx="9.5" ry="6.8" fill="#A8506B"/><ellipse rx="6" ry="3.8" fill="#D98A8F"/>${[0,1,2,3,4,5].map(z=>`<circle cx="${f(Math.cos(z*1.05)*6.8)}" cy="${f(Math.sin(z*1.05)*4.6)}" r=".9" fill="#F6D98B"/>`).join('')}</g>`).join('');
    const cereza=(s,d)=>{const a=en(s,d);return`<g transform="translate(${f(a[0])} ${f(a[1])})"><circle cx="1.5" cy="2.5" r="9" fill="#3A1A08" opacity=".32"/><circle r="9" fill="url(#rk-cer)"/><circle cx="-3" cy="-3.5" r="2.6" fill="#fff" opacity=".75"/></g>`};
    const TONOS=[[0,0x5E,0x2D,0x0D],[.1,0x93,0x4F,0x1A],[.26,0xBB,0x73,0x28],[.46,0xD6,0x90,0x3B],[.66,0xE4,0xA8,0x4F],[.85,0xEE,0xBD,0x69],[1,0xF8,0xD7,0x92]],tono=u=>{let k=1;while(k<TONOS.length-1&&TONOS[k][0]<u)k++;const a=TONOS[k-1],b=TONOS[k],q=(u-a[0])/(b[0]-a[0]);return'rgb('+[1,2,3].map(z=>Math.round(a[z]+(b[z]-a[z])*q)).join(',')+')'};
    const brillo=(x,y,r,k)=>`<g transform="translate(${x} ${y})"><path class="bri" style="--n:${k}" d="M0 -${r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 -${r} 0Q0 0 0 -${r}Z"/></g>`;
    let cual=0,abiertas=0,vista=false;
    function hornea(){cual=Math.floor(Math.random()*N);abiertas=0;di.textContent='';ot.hidden=true;const T=L/N;
      let pan='';for(let k=0;k<16;k++){const u=k/15,w=W-(W-9)*Math.pow(u,1.15);pan+=aro(tono(Math.pow(u,.8)),f(w),f(-5.8*u),f(-9.2*u))}
      for(let k=0;k<46;k++){const a=en(az(k)*L,(az(k+50)-.5)*(W-22));pan+=`<ellipse cx="${f(a[0])}" cy="${f(a[1])}" rx="${f(2+az(k+9)*4)}" ry="${f(1.5+az(k+3)*2.5)}" fill="${k%3?'#7A3E14':'#FFE2A6'}" opacity="${k%3?.13:.22}" transform="rotate(${f(az(k+7)*180)} ${f(a[0])} ${f(a[1])})"/>`}
      pan+=`<ellipse rx="${RX}" ry="${RY}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="46 70 18 96 60 84 26 120" stroke-dashoffset="340" opacity=".2" transform="translate(-7 -11)"/>`;
      for(let i=0;i<N;i++){const s=i*T;pan+=costra(s+T*.27,i)+(i%4===3?higo(s+T*.74):ate(s+T*.74,['roj','ver','nar'][i%4]))+cereza(s+T*.5,i%2?-20:19)}
      // charola con blonda
      let s=`<defs><linearGradient id="rk-cos" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#EFD7A6"/></linearGradient>`+[['roj','#F0505A','#B3121F'],['ver','#5CC873','#1E7A3A'],['nar','#FFC04D','#E07A0E']].map(([n,a,b])=>`<linearGradient id="rk-${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')+`<radialGradient id="rk-cer" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FF5A66"/><stop offset="1" stop-color="#9C0F1E"/></radialGradient><radialGradient id="rk-luz"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset=".5" stop-color="#F2C14E" stop-opacity=".45"/><stop offset="1" stop-color="#F2C14E" stop-opacity="0"/></radialGradient><filter id="rk-b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><g id="rk-pan">${pan}</g>`;
      for(let i=0;i<N;i++)s+=`<clipPath id="rk-c${i}"><path d="${tramo(i*T+.7,(i+1)*T-.7,W/2+9)}"/></clipPath>`;
      s+=`</defs><ellipse cx="4" cy="13" rx="216" ry="170" fill="#000" opacity=".34" filter="url(#rk-b)"/><g class="blonda">`;
      for(let k=0;k<42;k++){const a=k/42*TAU;s+=`<circle cx="${f(Math.cos(a)*207)}" cy="${f(Math.sin(a)*159)}" r="14.5" fill="#FFF9EE"/>`}
      s+=`<ellipse rx="207" ry="159" fill="#FFF9EE"/>`;
      for(let k=0;k<42;k++){const a=k/42*TAU;s+=`<circle cx="${f(Math.cos(a)*208.5)}" cy="${f(Math.sin(a)*160.5)}" r="4.2" class="hoyo"/>`}
      for(let k=0;k<84;k++){const a=(k+.5)/84*TAU;s+=`<circle cx="${f(Math.cos(a)*196)}" cy="${f(Math.sin(a)*149)}" r="${k%2?1.5:2.6}" class="hoyo"/>`}
      s+=`<ellipse rx="96" ry="54" fill="none" stroke="#F0E5CF" stroke-width="2.5" stroke-dasharray=".1 8" stroke-linecap="round"/><ellipse rx="78" ry="41" fill="none" stroke="#F3EAD8" stroke-width="1.5"/>`;
      for(let k=0;k<72;k++){const a=en(az(k+200)*L,(az(k+300)-.5)*(W-14));s+=`<ellipse cx="${f(a[0])}" cy="${f(a[1])}" rx="${f(1+az(k+9)*1.9)}" ry="${f(.8+az(k+4)*1.3)}" fill="${['#D6903B','#EEBD69','#BB7328'][k%3]}"/>`}
      s+=`</g>${brillo(-212,-158,13,0)}${brillo(214,-150,9,3)}${brillo(-218,146,8,5)}${brillo(210,158,12,2)}${brillo(-188,-176,5,6)}${brillo(190,-172,5,1)}${brillo(196,176,5,4)}<g class="sombras" transform="translate(3 8)">`;
      const D=[];for(let i=0;i<N;i++){const m=en((i+.5)*T,0),dx=m[3]*30,dy=m[4]*30,g=(az(i+cual)-.5)*9;D.push(`--dx:${f(dx)}px;--dy:${f(dy)}px;--g:${f(g)}deg;transform-origin:${f(m[0])}px ${f(m[1])}px`);s+=`<path class="so" style="${D[i]}" d="${tramo(i*T+2,(i+1)*T-2,W/2-3)}" filter="url(#rk-b)"/>`}
      s+=`</g>`;
      for(let i=0;i<N;i++)s+=`<g class="reb" data-i="${i}" role="button" tabindex="0" aria-label="Rebanada ${i+1}" style="${D[i]};--n:${i}"><path class="toca" d="${tramo(i*T,(i+1)*T,W/2+4)}"/><path d="${tramo(i*T+.1,(i+1)*T-.1,W/2-2)}" fill="#55280B"/><g clip-path="url(#rk-c${i})"><use href="#rk-pan"/></g></g>`;
      s+=`<g class="premio"><circle r="86" fill="url(#rk-luz)" class="luz"/><g class="rayos">${[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>`<path d="M0 -${k%2?44:52}V-${k%2?56:70}" stroke="#F2C14E" stroke-width="${k%2?3:4.5}" stroke-linecap="round" transform="rotate(${k*30})"/>`).join('')}</g><g class="monito"><ellipse cx="0" cy="34" rx="20" ry="4.5" fill="#000" opacity=".16"/><path d="M-9 19c-1.5 9-1 13 3.5 13s4.5-5 4.5-10M9 19c1.5 9 1 13-3.5 13s-4.5-5-4.5-10" fill="#FFFDF6" stroke="#CFC3AC" stroke-width="2" stroke-linejoin="round"/><path d="M-11 1c-9 1-14 6-12 10s8 2 12-2M11 1c9 1 14 6 12 10s-8 2-12-2" fill="#FFFDF6" stroke="#CFC3AC" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="11" rx="13" ry="15" fill="#FFFDF6" stroke="#CFC3AC" stroke-width="2"/><circle cx="0" cy="-12" r="13" fill="#FFFDF6" stroke="#CFC3AC" stroke-width="2"/><path d="M-5 -24c2-4 7-4 8 0" fill="none" stroke="#CFC3AC" stroke-width="2" stroke-linecap="round"/><circle cx="-4.5" cy="-13" r="1.7" fill="#6B5F4B"/><circle cx="4.5" cy="-13" r="1.7" fill="#6B5F4B"/><path d="M-3.5 -7.5q3.5 3 7 0" fill="none" stroke="#6B5F4B" stroke-width="1.6" stroke-linecap="round"/><circle cx="-8" cy="-9.5" r="2.2" fill="#F4B8B0" opacity=".8"/><circle cx="8" cy="-9.5" r="2.2" fill="#F4B8B0" opacity=".8"/><path d="M-6 7q6 4 12 0" fill="none" stroke="#E3D8C2" stroke-width="2" stroke-linecap="round"/></g></g><g class="vuela"></g>`;
      sv.innerHTML=s;sv.classList.remove('ya');if(vista)ola()}
    const ola=()=>{if(SIN)return;sv.classList.remove('ola');void sv.getBoundingClientRect();sv.classList.add('ola')};
    // migajas o confeti que salen volando
    function vuela(x,y,fiesta){if(SIN)return;const g=sv.querySelector('.vuela'),n=fiesta?34:9,C=fiesta?['#F2C14E','#D6263C','#2E9E5B','#fff','#FFE9A8']:['#E2A44C','#F5CE85','#BC7328'];let h='';
      for(let k=0;k<n;k++){const a=Math.random()*TAU,r=fiesta?70+Math.random()*130:18+Math.random()*34,w=fiesta?5+Math.random()*5:2+Math.random()*3;h+=`<rect x="${f(x-w/2)}" y="${f(y-w/2)}" width="${f(w)}" height="${f(fiesta?w*.55:w)}" rx="${fiesta?1:w/2}" fill="${C[k%C.length]}" style="--x:${f(Math.cos(a)*r)}px;--y:${f(Math.sin(a)*r*.8-(fiesta?30:6))}px;--r:${f(Math.random()*720-360)}deg;animation-duration:${f((fiesta?1.1:.6)+Math.random()*.6)}s"/>`}
      g.innerHTML=h;setTimeout(()=>{if(g.innerHTML===h)g.innerHTML=''},2200)}
    function parte(e){const r=e.target.closest&&e.target.closest('.reb');if(!r||r.classList.contains('ab'))return;const i=+r.dataset.i,m=en((i+.5)*L/N,0);sv.classList.remove('ola');r.classList.add('ab');sv.querySelectorAll('.so')[i].classList.add('ab');abiertas++;
      if(i===cual){sv.classList.add('ya');vuela(0,0,true);di.textContent='¡Te salió el monito! Ganaste 10% en tu primer video. Y sí, también te tocan los tamales.';ot.hidden=false;premia()}
      else{vuela(m[0],m[1]);di.textContent=sv.classList.contains('ya')?'Esa ya no traía nada. El monito ya salió.':['Sin monito. Prueba otra rebanada.','Nada por aquí. ¿Otra?','Te salvaste. ¿Le sigues?'][abiertas%3]}}
    sv.addEventListener('click',parte);sv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();parte(e)}});ot.onclick=hornea;hornea();
    new IntersectionObserver(([e],o)=>{if(e.isIntersecting){vista=true;ola();o.disconnect()}},{threshold:.5}).observe(sv);
  }
  // el monito trae premio: 10% en el primer video. Vale hasta el 7 de enero de 2027 (lo decidió Luis)
  const pb=$('#rosca .acts a'),premia=()=>{pb.textContent='Reclamar mi 10%';abre(pb,'Hola Chispa, me salió el monito en la rosca de su página y quiero mi 10% en mi primer video.');try{localStorage.setItem('chispa.monito','1')}catch(e){}};
  try{if(localStorage.getItem('chispa.monito'))premia()}catch(e){}
  rosca($('#roscav'),$('#suerte'),$('#otrarosca'));$('#rosca').hidden=false;
  $('#neg').placeholder='Tacos Beto, asada a $25, con estrellas'}
}
