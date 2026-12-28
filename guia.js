// ===== Chispita: asistente que guía y contesta. Trabaja con reglas en el navegador: no manda nada a internet. =====
(()=>{
const{$,$$,wa,SIN,quieto}=CHISPA,TEL='644 210 7795',lee=k=>{try{return localStorage.getItem(k)}catch(e){}},guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const promo=()=>!$('#promo').hidden,X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
const FLAMA='<svg class="flama" viewBox="0 0 120 136" aria-hidden="true"><g class="cu"><path d="M24 92c-8 2-13 8-14 15" fill="none" stroke="#E8590C" stroke-width="9" stroke-linecap="round"/><path class="br" d="M97 92c8-1 13-7 15-16" fill="none" stroke="#E8590C" stroke-width="9" stroke-linecap="round"/><path d="M62 4c5 17 20 25 29 41 14 25 13 50 0 66-9 12-20 17-31 17s-23-5-32-17C15 95 16 72 28 54c3 7 7 10 11 11-4-22 6-44 23-61z" fill="#FF7A1A"/><path d="M61 46c4 12 15 18 20 31 6 16 3 30-5 39-5 5-10 7-16 7s-12-2-17-8c-8-9-9-24-2-36 2 4 5 6 8 6-2-14 3-28 12-39z" fill="#FFC93A"/><g class="oj"><ellipse cx="46" cy="80" rx="12" ry="14" fill="#fff"/><ellipse cx="75" cy="80" rx="12" ry="14" fill="#fff"/><circle cx="49" cy="82" r="7.500" fill="#120E12"/><circle cx="73" cy="82" r="7.500" fill="#120E12"/><circle cx="51.500" cy="79" r="2.600" fill="#fff"/><circle cx="75.500" cy="79" r="2.600" fill="#fff"/></g><path d="M50 100c5 8 16 8 21 0z" fill="#7A1B0C"/><path d="M95 26l2.500 6.500L104 35l-6.500 2.500L95 44l-2.500-6.500L86 35l6.500-2.500z" fill="#FFF3C4"/><g class="gor"><path d="M34 44C38 16 58 2 80 6c12 3 18 14 18 26-6-7-12-9-18-8 5 7 8 13 8 20z" fill="#C4142A"/><rect x="28" y="38" width="66" height="15" rx="7.500" fill="#fff"/><circle cx="98" cy="35" r="9" fill="#fff"/></g></g></svg>'.replace(/(\.\d)00/g,'$1');

// ----- lo que vende Chispa: los precios se cambian aquí -----
const COSA={
 reel:['Reel editado','$349','Tus clips con gancho, subtítulos, música y efectos. Hasta 30 segundos.','.fila:nth-child(3)','quiero un reel editado. Ya tengo los clips'],
 promo:['Video promocional','$599','Guion, narración, tu logo animado y tus productos recortados. Hasta 35 segundos.','.fila:nth-child(2)','quiero un video promocional'],
 anim:['Video animado','$1,190','Personajes y escenarios creados para tu marca, con guion y narración. Hasta 60 segundos.','.fila:nth-child(1)','quiero un video animado a la medida'],
 post:['Post con diseño','$120','Una publicación con tu foto, tu logo y tus colores.','.pr','quiero un post con diseño'],
 carr:['Carrusel','$249','Hasta 7 láminas para explicar o enseñar varios productos.','.pr','quiero un carrusel'],
 graba:['Grabación en tu local','$500','Vamos a tu negocio y grabamos. Solo en Ciudad Obregón. La edición del video se cobra aparte.','.pr','quiero que vayan a grabar a mi local en Ciudad Obregón'],
 impulso:['Plan Impulso','$1,490 al mes','8 posts, 2 reels y 4 historias, listos para que tú los subas.','#planes',"me interesa el plan Impulso",2],
 crece:['Plan Crece','$2,490 al mes','12 posts, 4 reels y 12 historias. Nosotros publicamos y contestamos.','#planes','me interesa el plan Crece',1],
 domina:['Plan Domina','$3,990 al mes','16 posts, 8 reels y 20 historias. Publicamos, contestamos y configuramos tus anuncios. La inversión en anuncios va aparte.','#planes','me interesa el plan Domina',0],
 inv1:['Invitación','$690','Diseño con tus fotos, música, mapa, mesa de regalos y confirmación por WhatsApp.','.pases article:nth-child(1)','quiero una invitación digital'],
 inv2:['Invitación con lista en vivo','$1,190','Un link por familia con sus pases. Ves en tu celular quién va y quién falta.','.pases article:nth-child(2)','quiero la invitación con lista en vivo'],
 inv3:['Evento completo','$1,690','QR de entrada, número de mesa y video invitación para tus estados de WhatsApp.','.pases article:nth-child(3)','quiero la invitación de evento completo'],
 web:['Página web','Desde $2,490','Con tus productos, tu mapa y pedidos a tu WhatsApp.','.otros .o:nth-child(1)','quiero una página web'],
 logo:['Logo','Se cotiza','Tu marca desde cero, o tu logo de siempre con movimiento.','.otros .o:nth-child(2)','quiero un logo'],
 even:['Video de tu evento','Se cotiza','El video de tu fiesta, editado para que lo vuelvan a ver.','.otros .o:nth-child(3)','quiero el video de mi evento']};
const cosa=k=>{const c=[...COSA[k]];if(k==='promo'&&promo()){c[1]='$199';c[2]+=' Precio de promoción hasta el 31 de diciembre. Después queda en $599.';c[3]='#promo';c[4]='quiero el video promocional en $199 de fin de año'}return c};

// ----- dudas: respuestas de Chispa -----
const FAQ=[
 ['¿Lo veo antes de pagar?','Sí. Te mandamos la muestra con marca de agua. Cuando la apruebas y pagas, te llega limpia y lista para publicar.',/antes de pagar|muestra|anticipo|adelantad|confia|segur[oa]|estafa|fraude|garant|de fiar|marca de agua/],
 ['¿En cuánto tiempo lo entregan?','Un video o un post suelto, entre 48 y 72 horas desde que nos mandas tu material.',/tiempo|tarda|entreg|cuando (esta|me|lo)|urge|rapido|dias|para hoy|manana/],
 ['¿Cómo se paga?','Con transferencia, depósito en OXXO o efectivo. Los planes se pagan mes a mes, sin plazo forzoso.',/pag[oau]|oxxo|transfer|efectivo|deposit|tarjeta|cobr/],
 ['¿Y si quiero cambios?','Cada pieza incluye una ronda de cambios. En los planes te mandamos una vista previa para que apruebes antes de publicar.',/cambi[oa]|correg|correcc|no me gust|modific/],
 ['¿Qué necesitan de mí?','Fotos o videos de tu negocio, tu logo y tus precios o promociones. Si no tienes buen material, lo vemos contigo.',/necesitan|que (les )?mando|material|que ocupan|requisit|no tengo (logo|foto|video)/],
 ['¿Tengo que darles mi contraseña?','No. Nos agregas como administradores desde Meta Business y nos quitas cuando quieras.',/contrasena|clave|password|acceso|administrador|hacke/],
 ['¿Puedo cancelar un plan?','Sí. Los planes van mes a mes y no tienen plazo forzoso.',/cancel|plazo|contrato|dejar de|salir/],
 ['¿Trabajan fuera de Ciudad Obregón?','Sí, el trabajo se hace en línea. Lo único que es solo en Ciudad Obregón es ir a grabar a tu local.',/donde (estan|son|se)|ubica|otra ciudad|fuera|otro estado|obregon|sonora|direccion|a domicilio/]];
$('#faq').innerHTML=FAQ.map(([q,a],n)=>`<details${n?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
if(promo())$('#dvideo').textContent='Desde $199';

// ----- plática -----
// nodo: [lo que dice, [[botón, a dónde va]]]
const N={
 inicio:['¡Hola! Soy Chispita y te ayudo a encontrar lo que buscas. ¿Qué necesitas?',[['Publicidad para mi negocio','negocio'],['Una invitación para mi fiesta','invita'],['Una página web o un logo','marca'],['Tengo una duda','dudas'],['Enséñame la página','paseo'],['Hablar con una persona','persona']]],
 nose:['No te preocupes, lo vemos rápido. ¿Para qué es?',[['Para mi negocio','urge'],['Para una fiesta o evento','invita']]],
 urge:['¿Qué te está pasando?',[['Quiero anunciar algo ya','video'],['Publico, pero se ve mal','posts'],['No tengo tiempo de publicar','redes'],['La gente no me encuentra en internet','=web']]],
 negocio:['Muy bien. ¿Qué quieres para tu negocio?',[['Un video','video'],['Publicaciones con mis fotos','posts'],['Que alguien maneje mis redes','redes'],['Ver un anuncio de muestra gratis','prueba'],['No sé, ayúdame','urge']]],
 video:['¿Qué tienes para hacer el video?',[['Ya grabé videos con mi celular','=reel'],['Solo tengo fotos o mi logo','=promo'],['Quiero personajes animados','=anim'],['No tengo nada grabado','=graba']]],
 posts:['¿Qué quieres publicar?',[['Una sola imagen','=post'],['Varias imágenes en una publicación','=carr'],['Publicaciones para todo el mes','redes']]],
 redes:['¿Quién va a subir las publicaciones?',[['Yo las subo, ustedes las hacen','=impulso'],['Ustedes publican y contestan','=crece'],['Ustedes hacen todo y también mis anuncios','=domina']]],
 invita:['¡Felicidades! ¿Qué quieres que haga tu invitación?',[['Que se vea bonita y confirmen','=inv1'],['Saber quién va y quién falta','=inv2'],['También controlar la entrada','=inv3'],['Quiero el video de mi evento','=even']]],
 marca:['¿Cuál de las dos?',[['Página web','=web'],['Logo','=logo']]],
 dudas:['Escoge tu duda o escríbela aquí abajo.',[...FAQ.map((f,n)=>[f[0],'?'+n]),['Mi duda es otra','persona']]],
 persona:[`Claro. Escríbenos por WhatsApp al ${TEL} y te contesta una persona de Chispa.`,[['Abrir WhatsApp','w:Hola Chispa, tengo una duda.'],['Volver al principio','inicio']]],
 prueba:['Escribe tu negocio, qué vendes y a cuánto. Por ejemplo: Tacos Beto, asada a $25, rojo con amarillo.\nCon eso te hago un anuncio de muestra, gratis.',[['Volver al principio','inicio']]],
 precios:[()=>`Estos son los precios, en pesos:\n\nVideo: ${promo()?'promocional $199 hasta el 31 de diciembre, ':''}reel $349, ${promo()?'':'promocional $599, '}animado $1,190.\nPublicaciones: post $120, carrusel $249.\nRedes al mes: $1,490, $2,490 o $3,990.\nInvitaciones: $690, $1,190 o $1,690.\nPágina web: desde $2,490.`,[['Ayúdame a escoger','nose'],['Volver al principio','inicio']]]};
const D=document,html=(t,c,h)=>{const e=D.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const mono=html('button','mono',FLAMA);mono.type='button';mono.setAttribute('aria-label','Abrir a Chispita, tu ayudante');mono.setAttribute('aria-expanded','false');
const dice=html('div','dice no');dice.innerHTML=`<button type="button" class="dt"></button><button type="button" class="dx" aria-label="Cerrar mensaje">${X}</button>`;
const chat=html('section');chat.id='chat';chat.hidden=true;chat.setAttribute('role','dialog');chat.setAttribute('aria-label','Chispita, ayudante de Chispa');
chat.innerHTML=`<div class="cab">${FLAMA}<div><strong>Chispita</strong><span>Ayudante automático de Chispa</span></div><button type="button" aria-label="Cerrar a Chispita">${X}</button></div><div class="plat" role="log" aria-live="polite" tabindex="0" aria-label="Plática"></div><form class="manda"><input aria-label="Escribe tu duda" placeholder="Escribe tu duda" maxlength="300" autocomplete="off" enterkeyhint="send"><button type="submit">Enviar</button></form>`;
D.body.append(dice,mono,chat);
const log=chat.querySelector('.plat'),inp=chat.querySelector('input');let nodo='',turno=0;
const baja=e=>{log.scrollTop=Math.max(0,e.offsetTop-log.offsetTop-(log.clientHeight>420?90:60))};
const pon=(c,t)=>{const e=html('div',c);e.textContent=t;log.append(e);return e};
function contesta(txt,ops,rec){const mio=++turno;log.querySelectorAll('.ops').forEach(o=>o.remove());
 const espera=html('div','el',`<div class="puntos"><i></i><i></i><i></i></div>`);log.append(espera);log.scrollTop=1e6;
 setTimeout(()=>{espera.remove();if(mio!==turno)return;const yo=[...log.querySelectorAll('.yo')].pop(),primero=pon('el',txt);
  if(rec){const r=html('div','rec');[['strong',rec[0]],['b',rec[1]],['span',rec[2]]].forEach(([t,x])=>{const e=D.createElement(t);e.textContent=x;r.append(e)});log.append(r)}
  const o=html('div','ops');ops.forEach(([t,a])=>{const w=a.startsWith('w:'),b=D.createElement(w?'a':'button');b.textContent=t;if(w){b.className='ws';b.href=wa(a.slice(2));b.target='_blank';b.rel='noopener'}else{b.type='button';b.onclick=()=>{pon('yo',t);va(a)}}o.append(b)});log.append(o);baja(yo&&yo.nextSibling===primero?yo:primero)},SIN?0:420)}
function va(a){
 if(a==='paseo')return paseo(0);
 if(a[0]==='='){const k=a.slice(1),c=cosa(k);nodo=k;return contesta('Esto es lo que te conviene:',[['Pedirlo por WhatsApp','w:Hola Chispa, '+c[4]+'. Me ayudó Chispita en su página.'],['Verlo en la página','@'+k],['Tengo una duda','dudas'],['Volver al principio','inicio']],c)}
 if(a[0]==='@'){const c=cosa(a.slice(1));cierra();if(c[5]!==undefined)$$('#seg button')[c[5]].click();return senala(c[3])}
 if(a[0]==='?')return contesta(FAQ[+a.slice(1)][1],[['Otra duda','dudas'],['Ayúdame a escoger','nose'],['Hablar con una persona','persona']]);
 nodo=a;const n=N[a];contesta(typeof n[0]==='function'?n[0]():n[0],n[1]);if(a==='prueba')inp.focus()}
function senala(s){const e=$(s);if(!e)return;const alto=e.offsetHeight>innerHeight*.7;e.scrollIntoView({behavior:SIN?'auto':'smooth',block:alto?'start':'center'});if(s[0]==='#'&&s!=='#promo')return;e.classList.remove('senala');void e.offsetWidth;setTimeout(()=>e.classList.add('senala'),SIN?0:650);setTimeout(()=>e.classList.remove('senala'),4200)}

// Lo que escriben: primero dudas, luego lo que venden, luego un anuncio
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const TEMA=[[/persona|humano|asesor|llamar|telefono|numero|whats/,'persona'],[/invita|boda|xv|quince|bautiz|cumple|fiesta/,'invita'],[/pagina|sitio|web/,'=web'],[/logo|marca\b/,'=logo'],[/redes|facebook|instagram|tiktok|community|plan(es)?\b|mensual|al mes|publicar/,'redes'],[/carrusel/,'=carr'],[/post|foto|imagen|diseno|flyer|volante/,'posts'],[/animad|caricatura|personaj/,'=anim'],[/reel|clips/,'=reel'],[/grab(ar|en|acion)/,'=graba'],[/video|comercial|anuncio|public/,'video'],[/no se\b|ayud|recomiend|conviene|escoger|cual/,'nose'],[/hola|buen[oa]s|que tal/,'inicio']];
function escucha(t){pon('yo',t);const l=llano(t),pide=/\$\s?\d/.test(t)&&!/[?¿]/.test(t)&&!/^(cuanto|que|como)/.test(l);
 if(nodo==='prueba'||pide){nodo='';cierra();$('#neg').value=t;$('#gancho').requestSubmit();return}
 if(/cookie|privacidad|mis datos|datos personales/.test(l))return contesta('Esta página no usa cookies para rastrearte y lo que me escribes se queda en tu teléfono. Hasta abajo de la página está el aviso de privacidad completo.',[['Otra duda','dudas'],['Volver al principio','inicio']]);
 if(/gracias|adios|bye|listo/.test(l))return contesta('¡Con gusto! Aquí ando si me necesitas.',[['Volver al principio','inicio']]);
 if(/cuanto (cuesta|sale|vale|cobran|es)|precio|costo|cobran|tarifa/.test(l)){const x=TEMA.find(([r,a])=>r.test(l)&&a!=='nose'&&a!=='inicio'&&a!=='persona');return va(x?x[1]:'precios')}
 const f=FAQ.findIndex(x=>x[2].test(l));if(f>=0)return va('?'+f);
 const x=TEMA.find(x=>x[0].test(l));if(x)return va(x[1]);
 contesta('Esa no me la sé y no te quiero inventar. Mándasela a una persona de Chispa: ya va escrita.',[['Preguntar por WhatsApp','w:Hola Chispa, tengo una duda: '+t],['Ver las dudas comunes','dudas'],['Volver al principio','inicio']])}
chat.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;inp.value='';escucha(v)};

function abre(a){calla();chat.hidden=false;mono.style.visibility='hidden';mono.setAttribute('aria-expanded','true');if(a||!log.children.length)va(a||'inicio');log.focus({preventScroll:true})}
function cierra(){if(chat.hidden)return;chat.hidden=true;mono.style.visibility='';mono.setAttribute('aria-expanded','false');mono.focus({preventScroll:true})}
mono.onclick=()=>abre();chat.querySelector('.cab button').onclick=cierra;D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden)cierra()});
$$('[data-guia]').forEach(b=>b.onclick=()=>abre(b.dataset.guia));

// ----- globito: dice qué hacer en cada sección, una sola vez -----
const TIP=[['#precios','Toca un precio y se abre WhatsApp para pedirlo.','video'],['#fotos','Mándanos tus fotos como estén. Nosotros las arreglamos.','posts'],['#planes','¿No sabes qué plan escoger? Tócame y te digo.','redes'],['#invitaciones','Toca el sobre. Así les llega a tus invitados.','invita'],['#dudas','¿No está tu duda? Pregúntame.','dudas']];
const dt=dice.querySelector('.dt'),dx=dice.querySelector('.dx');let reloj=0,mudo=false,paso=-1,visto=new Set();
function calla(){clearTimeout(reloj);dice.classList.add('no')}
function globo(t,ir,ms=6500){if(mudo||paso>=0||!chat.hidden)return;dt.textContent=t;dt.onclick=()=>abre(ir);dice.classList.remove('no');clearTimeout(reloj);reloj=setTimeout(calla,ms)}
dx.onclick=()=>{if(paso>=0)return fin();mudo=true;calla()};
$('.mono2').innerHTML=FLAMA;new IntersectionObserver(([e])=>mono.classList.toggle('fuera',e.isIntersecting)).observe($('.mono2'));
const mira=new IntersectionObserver(E=>E.forEach(e=>{const n=TIP.findIndex(t=>t[0]==='#'+e.target.id);if(!e.isIntersecting||visto.has(n)||paso>=0)return;visto.add(n);globo(TIP[n][1],TIP[n][2])}),{rootMargin:'-45% 0px -45% 0px'});TIP.forEach(t=>mira.observe($(t[0])));

// ----- paseo: Chispita enseña la página parada por parada -----
const PASO=[['#necesitas','Aquí escoges qué necesitas. Cada cuadro te lleva a su precio.'],['#precios','Estos son los videos. Toca uno y se abre WhatsApp con el pedido escrito.'],['#fotos','Con tus fotos hacemos publicaciones con tu logo y tus precios.'],['#planes','Aquí nos encargamos de tus redes todo el mes. Cambia de plan con los botones.'],['#invitaciones','Y si tienes fiesta, aquí están las invitaciones. ¡Eso es todo!']];
const sig=html('button','sig');sig.type='button';
function paseo(n){paso=n;cierra();clearTimeout(reloj);$(PASO[n][0]).scrollIntoView({behavior:SIN?'auto':'smooth'});dice.classList.add('paseo');dice.classList.remove('no');dt.textContent=PASO[n][1];dt.onclick=null;const ult=n===PASO.length-1;sig.textContent=ult?'Terminar':`Siguiente (${n+1} de ${PASO.length})`;sig.onclick=()=>ult?(fin(),abre('nose')):paseo(n+1);dx.textContent=ult?'':'Salir';dx.hidden=ult;dx.removeAttribute('aria-label');dice.insertBefore(sig,dx);sig.focus({preventScroll:true})}
function fin(){paso=-1;sig.remove();dice.classList.remove('paseo');dx.hidden=false;dx.innerHTML=X;dx.setAttribute('aria-label','Cerrar mensaje');calla()}

// ----- aviso de cookies: informa la verdad y se recuerda en el navegador -----
if(lee('chispa-aviso')!=='1'){const a=html('div');a.id='aviso';a.setAttribute('role','region');a.setAttribute('aria-label','Aviso de cookies');a.innerHTML='<span>Esta página no usa cookies para rastrearte. <a href="legal.html#cookies">Saber más</a></span><button type="button">Entendido</button>';a.hidden=true;D.body.append(a);const sale=()=>{if(scrollY>innerHeight*.6){a.hidden=false;mide();removeEventListener('scroll',sale)}};addEventListener('scroll',sale,{passive:true});
 const mide=()=>R.style.setProperty('--av',innerWidth<821&&!a.hidden?a.offsetHeight+'px':'0px'),R=D.documentElement;mide();addEventListener('resize',mide);D.fonts.ready.then(mide);a.querySelector('button').onclick=()=>{guarda('chispa-aviso','1');a.hidden=true;mide()}}
})();
