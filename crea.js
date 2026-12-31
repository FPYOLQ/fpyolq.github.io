// ===== Taller de anuncios: el cliente pide con texto o escoge, y todo sale con la marca de Chispa =====
(()=>{
const{$,wa,SIN,nombra}=CHISPA,{mezcla,contraste,luz,LOOK}=PEDIDO;
const dlg=$('#anuncio'),cv=$('#lienzo'),W=720,H=1280,TAU=Math.PI*2,RUTA='l-';let g=cv.getContext('2d',{alpha:false});
const EFE={nada:'Ninguno',chispas:'Chispas',confeti:'Confeti',corazones:'Corazones',estrellas:'Estrellas',fuego:'Fuego',burbujas:'Burbujas',nieve:'Nieve'},MUS={fuerte:'Con ritmo',cumbia:'Cumbia',suave:'Suave',nada:'Sin música'},VEL=[['0.75','Lento'],['1','Normal'],['1.35','Rápido']];
const TIPOS={rotulo:'Rótulo',gruesas:'Gruesas',elegantes:'Elegantes',altas:'Altas',redondas:'Redondas',retro:'Retro',modernas:'Modernas',caligrafia:'Cursivas','a mano':'A mano',neon:'Neón',comic:'Cómic',infantil:'Infantiles',vaquera:'Vaqueras',navidad:'Navidad',gotica:'Góticas',terror:'Terror',pixel:'Pixel',maquina:'Máquina',estencil:'Esténcil',especial:'Especiales'};
const PALETAS=[['Carbón','#C8202F','#FFFFFF','#FFD23F'],['Tianguis','#FFD23F','#C8202F','#17131A'],['Rótulo','#FFE9B0','#D8232A','#1C57B8'],['Pino','#0E3B2C','#FFFFFF','#FF8A5C'],['Vino','#4A0F22','#FFE9DC','#F2B8A0'],['Chicle','#FF5FA8','#FFFFFF','#FFF04D'],['Limón','#D4FF3A','#17131A','#5A2BE0'],['Agua','#0B5FFF','#FFFFFF','#7DF9FF'],['Durazno','#FFD9C2','#7A1F3D','#E8552D'],['Menta','#C9F2DE','#0D4035','#FF5A4E'],['Mora','#2A1A66','#FFFFFF','#FF4FA0'],['Nopal','#2F6B3A','#FFF4D6','#FFCF3A'],['Barro','#A8431F','#FFF0DC','#FFD27A'],['Café','#EFE3D0','#3B2416','#B5532A'],['Noche','#120A24','#FF3FA4','#3FF0FF'],['Papel','#F6F1E7','#17131A','#D8232A'],['Lila','#C9B6FF','#2A1460','#FF5B2E'],['Gris','#E6E6EA','#17131A','#FF3B30']];
const PARES=[['anton','instrument_i'],['archivo','instrument_i'],['knewave','lobster'],['caprasimo','pacifico'],['bricolage','playfair_i'],['fredoka','chewy'],['bowlby','kaushan'],['syne','greatvibes'],['alfa','rye'],['bebas','marker'],['dynapuff','pacifico'],['bagel','shrikhand'],['league','caveat'],['poppins9','instrument_i'],['luckiest','bangers'],['bungee','yellowtail'],['bodoni','cormorant_i'],['bigshoulders','rocksalt'],['playfair','playfair_i'],['shrikhand','shrikhand']];
let A=null,ESC=[],total=0,t0=0,vivo=false,fin=false,mudo=false,au=null,sal=null,vez=0,haciendo=false;

// ----- el motor y las letras se bajan hasta que hacen falta -----
const pedido={};const trae=s=>pedido[s]||(pedido[s]=new Promise((si,no)=>{const e=document.createElement('script');e.src=s;e.onload=si;e.onerror=()=>{delete pedido[s];e.remove();no(new Error(s))};document.head.append(e)}));
let motorListo;const motor=()=>motorListo||(motorListo=Promise.all([trae('motor.js'),trae('letras.js')]).then(()=>TC.pon(LETRAS_CHISPA,RUTA)).catch(e=>{motorListo=null;throw e}));
const espera=ms=>new Promise(r=>setTimeout(r,ms)),letrasListas=()=>Promise.race([Promise.all([...new Set([A.letra,A.letra2||A.letra,'archivo'])].map(TC.carga)),espera(7000)]);

// ----- utilidades de dibujo -----
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sale=x=>1-(1-lim(x))**3,rebota=x=>{x=lim(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},azar=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)},uno=a=>a[Math.random()*a.length|0];
function sobre(f,no){const c=A.col.filter(x=>x!==f&&x!==no&&contraste(x,f)>=3.2);return(PEDIDO.luz(f)<.05&&c.find(x=>contraste(x,f)>=4.5))||c[0]||(contraste('#FFFFFF',f)>contraste('#120E12',f)?'#FFFFFF':'#120E12')}
// Hay fondos y estilos que solo se leen sobre oscuro
const DE_NOCHE=new Set(['reja','noche','pizarra']),EST_NOCHE=new Set(['neon','gis','leds']);
const piso=f=>A.fondo==='foto'?'#1B1A1E':(DE_NOCHE.has(A.fondo)||EST_NOCHE.has(A.estilo))&&luz(f)>.1?mezcla(f,'#000000',.74):f;
function tinta(f){const l=sobre(f),claro=luz(l)>luz(f),C=[...A.col,'#FFFFFF',mezcla(l,'#120E12',.6)].filter(x=>x!==f&&x!==l&&contraste(x,f)>=(A.fondo==='foto'?6:3)),a=C.find(x=>luz(x)>luz(f)===claro)||l;if(/^(rotulo|borde|bloque)$/.test(A.estilo)&&luz(f)>.4&&luz(f)<.95)return[f,l,'#FFFFFF',mezcla(l,'#120E12',luz(l)<.03?0:.6)];return[f,l,a,luz(f)<.05?mezcla(f,'#FFFFFF',.3):mezcla(f,'#000000',.5)]}
// Marca con asteriscos la parte que resalta: un número si lo hay, si no el final
function resalta(t){const p=t.replace(/[*\n]/g,' ').split(/\s+/).filter(Boolean);if(p.length<2)return p.join(' ');let i=p.findIndex(x=>/\d/.test(x));const j=i>=0?i:p.length-1;if(i<0){i=j;if(p.length>2&&p[j].replace(/[^\wáéíóúñü]/gi,'').length<4)i--}
 p[i]=p[i].replace(/^([¿¡"“(]*)/,'$1*');p[j]=p[j].replace(/([?!.,;:…"”)]*)$/,'*$1');return p.join(' ')}
function caja(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function estrella(x,y,r,n,k,a){g.beginPath();for(let i=0;i<n*2;i++){const q=i%2?r*k:r,b=a+i/n*Math.PI;g.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}g.closePath()}
function boton(t,x,y,w,fondo,tt,mx=46){const p=rebota(tt/.45);if(tt<=0)return;g.font='800 100px Inter';const s=Math.min(mx,(w-70)/g.measureText(t).width*100),an=g.measureText(t).width*s/100+76,al=s*2.1;g.save();g.translate(x,y);const l=p*(1+Math.max(0,Math.sin(tt*6))*.035);g.scale(l,l);g.fillStyle=fondo;caja(-an/2,-al/2,an,al,al*.28);g.fill();g.font=`800 ${s}px Inter`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=sobre(fondo);g.fillText(t,0,s*.05);g.restore()}


// ----- lo que cae sobre el anuncio -----
function efecto(t,f){const e=A.efecto;if(e==='nada'||SIN)return;const C=[...A.col,'#FFFFFF'].filter(c=>contraste(c,f)>1.5);if(!C.length)C.push('#120E12');
 g.save();for(let i=0;i<34;i++){const a=azar(i),b=azar(i+50),d=azar(i+90),v=.12+b*.14,c=C[i%C.length];let y=((a+t*v)%1.15-.07)*H,x=b*W+Math.sin(t*1.7+i)*34;g.fillStyle=g.strokeStyle=c;g.save();g.globalAlpha=.95;
  if(e==='confeti'){g.translate(x,y);g.rotate(t*3*(d-.5)+i);g.scale(1,Math.cos(t*5+i));g.fillRect(-13,-8,26,16)}
  else if(e==='nieve'){g.fillStyle='#FFFFFF';g.globalAlpha=.85;g.beginPath();g.arc(x,y,4+d*9,0,TAU);g.fill()}
  else if(e==='burbujas'){g.lineWidth=4;g.globalAlpha=.75;const r=12+d*32;g.beginPath();g.arc(x,H-y,r,0,TAU);g.stroke();g.beginPath();g.arc(x-r*.35,H-y-r*.35,r*.16,0,TAU);g.fill()}
  else if(e==='corazones'){const r=13+d*20;g.translate(x,H-y);g.rotate(Math.sin(t*2+i)*.3);g.beginPath();g.moveTo(0,r);g.bezierCurveTo(-r*1.7,-r*.2,-r*.8,-r*1.4,0,-r*.45);g.bezierCurveTo(r*.8,-r*1.4,r*1.7,-r*.2,0,r);g.fill()}
  else if(e==='estrellas'){if(i>19){g.restore();continue}const p=Math.max(0,Math.sin(t*2.4+i*1.9));estrella(b*W,a*H,(14+d*28)*p,4,.24,0);g.fill()}
  else if(e==='fuego'){const q=(a+t*(.35+b*.3))%1,r=(46+d*52)*(1-q);g.globalAlpha=.9*(1-q);g.fillStyle=q<.3?'#FFD21F':q<.6?'#FF7A1A':'#E3182D';g.beginPath();g.arc(i/33*W+Math.sin(t*3+i)*16,H-q*330+20,r,0,TAU);g.fill()}
  else{if(i>23){g.restore();continue}const s=Math.floor(i/8),q=(t*.75+s*.33)%1,n=Math.floor(t*.75+s*.33)*3+s,cx=W*(.12+azar(n+7)*.76),cy=H*(.1+azar(n+31)*.8),an=i%8/8*TAU;g.lineCap='round';g.lineWidth=11*(1-q);g.globalAlpha=1-q*.4;const r=34+sale(q)*120;g.beginPath();g.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);g.lineTo(cx+Math.cos(an)*(r+38*(1-q)),cy+Math.sin(an)*(r+38*(1-q)));if(q<.97)g.stroke()}
  g.restore()}g.restore()}


// ===== Marca de agua: se pinta al final de cada cuadro, en los mismos pixeles que se ven y que se guardan =====
function marca(t,sola){g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.translate(W/2,H/2);g.rotate(-.48);
 g.font='800 46px Inter';g.lineWidth=2;const d=t*12%220;for(let y=-5;y<=5;y++)for(let x=-2;x<=2;x++){const px=x*360+(y%2?180:0),py=y*150+d*.68-75;g.globalAlpha=.2;g.fillStyle='#FFFFFF';g.fillText('chispa',px,py);g.globalAlpha=.22;g.strokeStyle='#120E12';g.strokeText('chispa',px,py)}
 // la grande, cruzada en medio
 g.font='900 188px Inter';g.lineWidth=5;g.globalAlpha=.3;g.fillStyle='#FFFFFF';g.fillText('CHISPA',0,0);g.globalAlpha=.42;g.strokeStyle='#120E12';g.strokeText('CHISPA',0,0);g.restore();
 // y un sello sólido que cambia de lugar para que no se pueda recortar
 const abajo=Math.floor(t/2.6)%2&&!(!sola&&innerWidth<821&&dlg.classList.contains('viendo')),n=Math.floor(t/2.6)%2,y=abajo?H-66:66,p=SIN||sola===2?1:rebota((t%2.6)/.4);g.save();g.translate(W/2,y);g.scale(p,p);g.fillStyle='#0E3B2C';caja(-205,-33,410,66,18);g.fill();g.fillStyle='#FFFFFF';g.font='800 29px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText(n?'@chispa.estudioo':'Muestra de Chispa',0,1);g.restore()}

// ----- guion: cada dato del pedido se vuelve una escena -----
const MAY=new Set(['gruesas','altas','neon','pixel','estencil','terror']);let nFoto=0,memo=new Map();
function guion(){const c=A.col,E=[],V=A.sorpresa||LOOK[A.giro]||LOOK.tienda,nom=A.nombre||'Tu negocio',may=MAY.has((LETRAS_CHISPA.find(l=>l.id===A.letra)||{}).t)?1:0;let n=0;
 const mas=(k,txt,q,min,o={},enc)=>{const f=piso(c[q]);let mov=A.mov||V.movs[n%V.movs.length],ad=A.adorno;if(enc){if(/^(repite|rueda|circulo)$/.test(mov))mov='golpe';if(/^(enfasis|subrayado|flecha)$/.test(ad))ad='nada'}
  E.push({k,f,min,enc,tr:A.tr||V.trs[n%V.trs.length],E:{texto:resalta(txt)||' ',letra:A.letra,letra2:A.letra2||A.letra,efecto:A.estilo,mov,fondo:A.fondo,adorno:ad,color:tinta(f),may,...o}});n++};
 mas('gancho',A.gancho||'¿Ya viste?',1,1.5);mas('nombre',nom,0,2);
 A.prod.filter(p=>p.n).forEach((p,i)=>{const q=(i+2)%3,pc=s=>A.col.find(x=>x!==s&&contraste(x,s)>1.5)||sobre(s);
  if(p.foto)mas('prod'+i,p.n,q,2.5,{y:p.p?.715:.75,alto:.17},(t,f)=>{const r=sale(t/.5),l=600;g.save();g.translate(W/2,470+(1-r)*900);g.rotate(-.05+(1-r)*.5+Math.sin(t*1.6)*.012);g.fillStyle='#FFFFFF';caja(-l/2-14,-l/2-14,l+28,l+28,38);g.fill();caja(-l/2,-l/2,l,l,28);g.clip();const im=p.foto,z=l*(1.04+t*.05),m=Math.min(im.width,im.height);g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,-z/2,-z/2,z,z);g.restore();if(p.p)precio(p.p,W/2+175,730,132,t-.55,pc(f))});
  else if(p.p)mas('prod'+i,p.n,q,2.1,{y:.34,alto:.3},(t,f)=>precio(p.p,W/2,835,245,t-.4,pc(f)));
  else mas('prod'+i,p.n,q,1.5)});
 A.extra.filter(Boolean).slice(0,3).forEach((x,i)=>mas('extra',x,i%2?0:1,1.6));
 if(A.frase)mas('frase',A.frase,2,1.5);
 const D=[A.tel,A.hora,A.lugar].filter(Boolean);
 mas('final',nom,0,3.2,{y:D.length?.32:.37,alto:.3},(t,f)=>{const s=sobre(f),b=A.col.find(x=>x!==f&&x!==s&&contraste(x,f)>1.5)||s;boton(A.boton||'Pide hoy',W/2,D.length?735:830,W*.86,b,t-.6);
  D.forEach((x,i)=>{const p=sale((t-.8-i*.12)/.4);if(p<=0)return;const tel=x===A.tel;g.save();g.globalAlpha=p;g.font='800 100px Inter';const z=Math.min(tel?66:38,W*.86/g.measureText(x).width*100);g.font=`800 ${z}px Inter`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=s;g.fillText(x,W/2,(tel?850:A.tel?865:845)+i*66+(1-p)*40);g.restore()})});
 return E}
function precio(p,x,y,r,t,c){if(t<=0)return;const q=rebota(t/.45);g.save();g.translate(x,y);g.rotate(-.1+Math.sin(t*2.2)*.05+(1-q)*-1.5);g.scale(q,q);g.fillStyle=c;estrella(0,0,r,16,.84,t*.25);g.fill();g.font='100px Archivo';const s=Math.min(r*.95,r*1.42/g.measureText(p).width*100);g.font=s+'px Archivo';g.textAlign='center';g.textBaseline='middle';g.fillStyle=sobre(c);g.fillText(p,0,s*.06);g.restore()}


function arma(){const G=guion(),nu=new Map();let t=0;ESC=G.map((e,j)=>{const c=JSON.stringify(e.E)+(e.E.fondo==='foto'?nFoto:'');const r=memo.get(c)||TC.arma(e.E,W,H,A.foto);nu.set(c,r);const pal=e.E.texto.split(/\s+/).length,d=Math.max(e.min,Math.min(4.2,r.ent+.75+.25*pal)),dt=j<G.length-1?TC.TRANS[e.tr].d:0,q={...e,r,d,dt,t0:t};t+=d-dt*.5;return q});memo=nu;total=t}
let la,lb;function pon(c,e,t){const o=g;g=c;g.save();try{TC.escena(c,e.r,Math.max(0,t));if(e.enc){g.restore();g.save();e.enc(t,e.f)}}finally{g.restore();g=o}}
function escena(t){let j=0;while(j<ESC.length-1&&t>=ESC[j+1].t0+ESC[j].dt*.5)j++;const e=ESC[j];
 if(SIN)pon(g,e,e.r.ent+2);
 else{const k=j<ESC.length-1&&t>=e.t0+e.d-e.dt?j:j>0&&t<ESC[j-1].t0+ESC[j-1].d?j-1:-1;
  if(k>=0){const z=ESC[k],i=z.t0+z.d-z.dt;la=la||TC.lienzo(W,H);lb=lb||TC.lienzo(W,H);const a=la.getContext('2d'),b=lb.getContext('2d');a.clearRect(0,0,W,H);b.clearRect(0,0,W,H);pon(a,z,t-z.t0);pon(b,ESC[k+1],t-i-z.dt*.42);g.save();TC.TRANS[z.tr].f(g,la,lb,lim((t-i)/z.dt),z.E.color,W,H);g.restore()}
  else pon(g,e,t-(j?ESC[j-1].t0+ESC[j-1].d-ESC[j-1].dt*.58:0))}
 efecto(t,e.f);return j}
function cuadro(t,sola){try{const j=escena(t);if(!fin&&!sola){g.fillStyle=sobre(ESC[j].f);g.fillRect(0,H-12,W*lim(t/total),12)}}finally{marca(t,sola)}}
function anda(ahora){if(!vivo||haciendo)return;const t=(ahora-t0)/1000*A.vel;if(t>=total&&!fin){fin=true;dlg.classList.remove('viendo')}try{cuadro(Math.max(0,t))}catch(e){vivo=false;throw e}requestAnimationFrame(anda)}

// ----- música hecha en el momento, según el estilo y la duración -----
function calla(){if(sal){try{sal.gain.setTargetAtTime(0,au.currentTime,.03)}catch(e){}const s=sal;setTimeout(()=>s.disconnect(),150);sal=null}}
function toca(dur){calla();if(A.musica==='nada')return;try{au=au||new AudioContext();au.resume();sal=au.createGain();sal.gain.value=mudo?0:.5;sal.connect(au.destination);compone(au,sal,au.currentTime+.05,dur)}catch(e){}}
function compone(au,sal,T,dur){
 const tono=(t,f,v,d,ti='sine',f2)=>{const o=au.createOscillator(),n=au.createGain();o.type=ti;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(sal);o.start(t);o.stop(t+d)};
 const rb=au.createBuffer(1,au.sampleRate*.12,au.sampleRate),b=rb.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*(1-i/b.length)**3;const plato=(t,v)=>{const s=au.createBufferSource(),n=au.createGain();s.buffer=rb;n.gain.value=v;s.connect(n).connect(sal);s.start(t)};
 const m=A.musica,p=(m==='cumbia'?.3:m==='suave'?.42:.25)/A.vel,F=[[220,277,330],[294,370,440],[330,415,494],[220,277,330]];
 for(let n=0;n*p<dur;n++){const t=T+n*p,c=F[Math.floor(n/8)%4];
  if(m==='cumbia'){if(n%4===0)tono(t,130,.8,.2,'sine',45);if(n%4!==1)tono(t,c[[0,0,2,1][n%4]]/2,.28,.24,'triangle');plato(t,.12);plato(t+p/2,.3);plato(t+p*.75,.14);if(n%2)c.forEach(f=>tono(t,f*2,.05,.12,'square'))}
  else if(m==='suave'){tono(t,c[[0,1,2,1][n%4]]*2,.2,1.1,'triangle');if(n%8===0)c.forEach(f=>tono(t,f/1,.09,3))}
  else{if(n%2===0)tono(t,170,.9,.22,'sine',42);if(n%4===2)plato(t,.5);plato(t+p/2,.13);tono(t,c[n%3]*(n%4?1:.5),.1,.17,'square')}}
 tono(T+dur,220,.5,.7,'triangle');tono(T+dur,554,.2,.9,'triangle')}

// ----- reproducir -----
function corre(){if(!vivo){vivo=true;requestAnimationFrame(anda)}}
function reproduce(){arma();fin=false;t0=performance.now();toca(total/A.vel);corre()}
let tur=0;async function muestra(k){ // tras editar un detalle, enseña la parte donde se nota
 const m=++tur;await letrasListas();if(m!==tur||!dlg.open||haciendo)return;arma();calla();const i=Math.max(0,ESC.findIndex(e=>e.k===k)),a=k==='cambio'?ESC[0].d-ESC[0].dt-.6:i?ESC[i-1].t0+ESC[i-1].d-ESC[i-1].dt*.6:0;t0=performance.now()-Math.max(0,a)/A.vel*1000;fin=false;corre()}
async function hace(txt,nuevo){const mia=++vez;calla();vivo=false;cierraHoja();if(!dlg.open){dlg.showModal();dlg.focus()}dlg.classList.add('cargando','viendo');
 const r=PEDIDO.lee(txt,nuevo?null:A),N=r.notas;$('#paso').textContent=nuevo?'Leyendo tu pedido':'Haciendo el cambio';A=r.s;
 const letras=motor().then(()=>Promise.all([letrasListas(),...['800 100px Inter','900 100px Inter','100px Archivo'].map(f=>document.fonts.load(f,'Añ$1'))]));letras.catch(()=>{});
 for(const n of N.slice(0,5)){await espera(300);if(mia!==vez)return;$('#paso').textContent=n}
 try{await Promise.all([letras,espera(400)])}catch(e){if(mia===vez)$('#paso').textContent='No cargó. Revisa tu internet y vuelve a intentar.';return}if(mia!==vez||!dlg.open)return;
 tipo='';llena();abre('pide');$('#nota').textContent=N.length?(nuevo?'Entendí esto. ':'')+N.join('. ')+'.':nuevo?'No encontré datos en tu texto. Ponlos en la pestaña Datos o escribe algo como: Tacos Beto, asada a $25, rojo con amarillo.':'No entendí ese cambio. Prueba con: ponle letra cursiva, fondo de rayos, que tiemble, con confeti. También puedes escogerlo en las pestañas.';
 if(A.nombre)nombra(A.nombre);dlg.classList.remove('cargando');if(!N.length)dlg.classList.remove('viendo');reproduce()}

// ----- pestañas y detalles -----
const IC={foto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'};
const nuevoBoton=(txt,al,cl)=>{const b=document.createElement('button');b.type='button';if(txt)b.textContent=txt;if(cl)b.className=cl;b.onclick=al;return b};
const marcaUno=(c,b)=>[...c.children].forEach(o=>o.setAttribute('aria-pressed',o===b));
function chips(id,ops,k,al){const c=$(id);c.textContent='';(Array.isArray(ops)?ops:Object.entries(ops)).forEach(([v,n])=>{const b=nuevoBoton(n,()=>{A[k]=k==='vel'?+v:v;marcaUno(c,b);al();manda()});b.setAttribute('aria-pressed',String(A[k])===v);c.append(b)})}
const nombres=(o,no=[])=>Object.fromEntries(Object.entries(o).filter(([k])=>!no.includes(k)).map(([k,v])=>[k,v.n]));
// Cuadritos con vista previa, pintados por el mismo motor
function cuadritos(id,o,k,w,h,pinta,no,al){const c=$(id);c.textContent='';Object.entries(o).forEach(([v,x])=>{if(no.includes(v))return;const l=document.createElement('canvas');l.width=w;l.height=h;try{pinta(l.getContext('2d'),v)}catch(e){}const b=nuevoBoton('',()=>{A[k]=v;marcaUno(c,b);al(v);manda()}),s=document.createElement('span');s.textContent=x.n;b.append(l,s);b.setAttribute('aria-pressed',A[k]===v);c.append(b)})}
let tipo='',cual='letra';
function pintaLetras(){const c=$('#letras'),L=LETRAS_CHISPA.filter(l=>l.t===tipo);c.textContent='';c.setAttribute('aria-busy','true');const este=tipo,al=A[cual]||A.letra;
 L.forEach(l=>{const b=nuevoBoton(l.n,()=>{A[cual]=l.id;A.propio.letra=1;marcaUno(c,b);if(cual==='letra')pintaEstilos();muestra('nombre');manda()});b.setAttribute('aria-pressed',al===l.id);c.append(b);TC.carga(l.id).then(ok=>{if(ok)b.style.fontFamily=`"t-${l.id}",Inter,sans-serif`;if(este===tipo)c.removeAttribute('aria-busy')})})}
async function pintaEstilos(){const id=A.letra;await TC.carga(id);if(id!==A.letra||!dlg.open)return;const f=piso(A.col[0]),col=tinta(f);cuadritos('#estilos',TC.EFECTOS,'estilo',176,112,(x,v)=>{const r=TC.arma({texto:'Aa',letra:A.letra,letra2:A.letra,efecto:v,mov:'acerca',fondo:'liso',adorno:'nada',color:col,alto:.8,ancho:.8},176,112);TC.escena(x,r,3)},['foto'],()=>muestra('nombre'))}
const PINTA={
 letra(){const u=(LETRAS_CHISPA.find(l=>l.id===(A[cual]||A.letra))||{}).t;tipo=tipo||u||'rotulo';const c=$('#tletras');c.textContent='';let act;Object.entries(TIPOS).forEach(([k,n])=>{const b=nuevoBoton(n,()=>{tipo=k;marcaUno(c,b);pintaLetras()});b.setAttribute('aria-pressed',k===tipo);if(k===tipo)act=b;c.append(b)});if(act)c.scrollLeft=act.offsetLeft-c.offsetLeft-20;pintaLetras();
  pintaEstilos()},
 mov(){chips('#movs',{'':'Variado',...nombres(TC.MOVS,['cuenta'])},'mov',()=>muestra('nombre'));chips('#trs',{'':'Variados',...nombres(TC.TRANS)},'tr',()=>muestra('cambio'));chips('#vels',VEL,'vel',reproduce)},
 fondo(){const col=tinta(A.col[0]);cuadritos('#fondos',TC.FONDOS,'fondo',108,144,(x,v)=>{if(v==='foto'&&A.foto)TC.FONDOS.foto.f(x,108,144,col,0,A.foto);else TC.FONDOS[v].f(x,108,144,DE_NOCHE.has(v)?[mezcla(col[0],'#000000',.6),...col.slice(1)]:col,1.3)},[],v=>{if(v==='foto'&&!A.foto){A.fondo='liso';$('#ffondo').click();return}muestra('nombre')});
  $('#cambiafoto').hidden=!A.foto;chips('#adornos',nombres(TC.ADORNOS),'adorno',()=>muestra('nombre'));chips('#efectos',EFE,'efecto',()=>muestra('nombre'))},
 color(){tonos();const c=$('#paletas');c.textContent='';PALETAS.forEach(([n,...p])=>{const b=nuevoBoton('',()=>{A.col=[...p];A.colN=[];A.propio.col=1;marcaUno(c,b);tonos();muestra('nombre');manda()}),i=document.createElement('i'),s=document.createElement('span');i.style.background=`linear-gradient(90deg,${p[0]} 0 50%,${p[1]} 50% 75%,${p[2]} 75%)`;s.textContent=n;b.append(i,s);b.setAttribute('aria-pressed',p.join()===A.col.join());c.append(b)})},
 musica(){chips('#musicas',MUS,'musica',reproduce)}};
function abre(k){for(const b of $('#pest').children){const si=b.dataset.p===k;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;$('#p-'+b.dataset.p).hidden=!si;if(si&&b.offsetParent)b.scrollIntoView({block:'nearest',inline:'center'})}$('#panel').scrollTop=0;if(PINTA[k])PINTA[k]()}
$('#pest').onclick=e=>{const b=e.target.closest('button');if(b)abre(b.dataset.p)};
$('#pest').onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;const L=[...$('#pest').children],b=L[(L.indexOf(document.activeElement)+d+L.length)%L.length];abre(b.dataset.p);b.focus()};
$('#cual').onclick=e=>{const b=e.target.closest('button');if(!b)return;cual=b.dataset.c;marcaUno($('#cual'),b);tipo='';PINTA.letra()};
function prods(){const c=$('#prods');c.textContent='';A.prod.forEach((p,i)=>{const d=document.createElement('div');d.className='prod';const q=i+1;d.innerHTML=`<label class="foto">${IC.foto}<input type="file" accept="image/*" aria-label="Foto del producto ${q}"></label><input maxlength="34" placeholder="Producto" aria-label="Producto ${q}" autocomplete="off"><input maxlength="10" placeholder="$0" inputmode="decimal" aria-label="Precio del producto ${q}" autocomplete="off"><button type="button" class="quita" aria-label="Quitar producto ${q}">${IC.x}</button>`;
  const[fo,n,pr,x]=d.children,pinta=()=>{if(p.foto){fo.classList.add('si');fo.style.backgroundImage=`url(${p.foto.toDataURL('image/jpeg',.6)})`}};n.value=p.n;pr.value=p.p;pinta();
  n.oninput=()=>{p.n=n.value.trim();edita('prod'+i)};pr.oninput=()=>{const v=pr.value.trim();p.p=/^\d[\d,.]*$/.test(v)?'$'+v:v;edita('prod'+i)};x.onclick=()=>{A.prod.splice(i,1);prods();edita('nombre');$('#mas').focus()};
  // La foto se queda en este equipo: se achica aquí y no se manda a ningún lado
  fo.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const R=new FileReader();R.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),z=document.createElement('canvas');z.width=im.width*k;z.height=im.height*k;z.getContext('2d').drawImage(im,0,0,z.width,z.height);p.foto=z;pinta();edita('prod'+i)};im.onerror=()=>$('#nota').textContent='Esa foto no se pudo abrir. Prueba con una en JPG o PNG.';im.src=R.result};R.readAsDataURL(f)};c.append(d)});$('#mas').hidden=A.prod.length>=5}
const abreFoto=(f,al)=>{if(!f)return;const R=new FileReader();R.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1300/Math.max(im.width,im.height)),z=document.createElement('canvas');z.width=im.width*k;z.height=im.height*k;z.getContext('2d').drawImage(im,0,0,z.width,z.height);al(z)};im.src=R.result};R.readAsDataURL(f)};
$('#ffondo').onchange=e=>{abreFoto(e.target.files[0],z=>{A.foto=z;A.fondo='foto';nFoto++;PINTA.fondo();muestra('nombre');manda()});e.target.value=''};$('#cambiafoto').onclick=()=>$('#ffondo').click();
let rel;function edita(k){manda();clearTimeout(rel);rel=setTimeout(()=>muestra(k),260)}
const CAM={nombre:'nombre',gancho:'gancho',frase:'frase',boton:'final',tel:'final',lugar:'final',hora:'final'};
function tonos(){const c=$('#tonos');c.textContent='';['Fondo','Segundo','Tercero'].forEach((n,i)=>{const l=document.createElement('label'),x=document.createElement('input');x.type='color';x.value=A.col[i];x.oninput=()=>{A.col[i]=x.value.toUpperCase();A.colN=[];A.propio.col=1;edita('nombre')};l.append(n,x);c.append(l)})}
function llena(){for(const k in CAM)$('#c-'+k).value=A[k];$('#c-extra').value=A.extra.join('\n');prods();manda()}
for(const k in CAM)$('#c-'+k).oninput=()=>{A[k]=$('#c-'+k).value.trim();A.propio[k]=1;if(k==='nombre')nombra(A.nombre);edita(CAM[k])};
$('#c-extra').oninput=()=>{A.extra=$('#c-extra').value.split('\n').map(x=>x.trim().slice(0,60)).filter(Boolean).slice(0,3);edita('extra')};
$('#mas').onclick=()=>{A.prod.push({n:'',p:''});prods();$('#prods').lastChild.children[1].focus()};
// Sorpréndeme: otra combinación completa, sin tocar los colores que pidió
function sorpresa(){const K=o=>Object.keys(o),[a,b]=uno(PARES);A.letra=a;A.letra2=b;A.estilo=uno(['limpia','limpia','sombra','bloque','calcomania','borde','eco','inflada','marcatextos','etiqueta','rayas','degradado','recorte','rotulo']);A.fondo=uno(K(TC.FONDOS).filter(k=>!/^(foto|nieve|barda|pizarra)$/.test(k)));A.adorno=uno(['nada','nada','destellos','enfasis','subrayado','marco','picado']);A.efecto=uno(['nada','nada','chispas','confeti','estrellas']);A.mov=A.tr='';
 const mz=(o,n,no)=>K(o).filter(k=>!no.includes(k)).sort(()=>Math.random()-.5).slice(0,n);A.sorpresa={movs:mz(TC.MOVS,5,['cuenta','circulo','rueda','marcador']),trs:mz(TC.TRANS,5,['corte'])};if(!A.colN.length&&!A.propio.col)A.col=uno(PALETAS).slice(1);
 tipo='';manda();const p=$('#pest [aria-selected=true]').dataset.p;if(PINTA[p])PINTA[p]();letrasListas().then(()=>{if(dlg.open&&!haciendo)reproduce()})}
$('#azar').onclick=$('#sorpresa').onclick=sorpresa;

// El pedido completo viaja en el mensaje de WhatsApp
const letraN=i=>(typeof LETRAS_CHISPA==='undefined'?{}:LETRAS_CHISPA.find(l=>l.id===i)||{}).n||'';
function manda(){const L=['Hola Chispa, hice este anuncio en su página y lo quiero sin marca de agua.',''],p=(a,b)=>b&&L.push(a+': '+b),T=(o,k,v)=>k?(TC[o][k]||{}).n:v;p('Negocio',A.nombre);A.prod.filter(x=>x.n).forEach(x=>L.push('- '+x.n+(x.p?' '+x.p:'')+(x.foto?' (tengo la foto)':'')));p('Colores',(A.colN.length?A.colN:A.col).join(', '));
 p('Letra',letraN(A.letra)+(A.letra2&&A.letra2!==A.letra?' con '+letraN(A.letra2):'')+', estilo '+T('EFECTOS',A.estilo).toLowerCase());p('Movimiento',T('MOVS',A.mov,'Variado')+', cambios: '+T('TRANS',A.tr,'Variados').toLowerCase());p('Fondo',T('FONDOS',A.fondo)+(A.adorno!=='nada'?' con '+T('ADORNOS',A.adorno).toLowerCase():''));if(A.efecto!=='nada')p('Efecto',EFE[A.efecto]);p('Música',MUS[A.musica]);
 p('Inicio',A.gancho);p('Frase',A.frase);p('Promos',A.extra.join(' / '));p('Botón',A.boton);p('Teléfono',A.tel);p('Dirección',A.lugar);p('Horario',A.hora);$('#quieroad').href=wa(L.join('\n'))}

// ===== Guardar: sale de los mismos cuadros, así que siempre lleva la marca =====
const hoja=$('#hoja'),hc=$('#hojac');let alto=false,liga='';
function cierraHoja(){alto=true;hoja.hidden=true;hc.textContent='';if(liga){URL.revokeObjectURL(liga);liga=''}}
const h=(t,...x)=>{const e=document.createElement(t);e.append(...x);return e},nArch=x=>'anuncio '+((A.nombre||'mi negocio').normalize('NFD').replace(/[^\w ]/g,'').trim().toLowerCase()||'mi negocio')+x;
const integrado=/Instagram|FBAN|FBAV|FB_IAB|musical_ly|TikTok/i.test(navigator.userAgent);
function abreHoja(...x){hc.textContent='';hc.append(...x);hoja.hidden=false;hc.focus()}
$('#guarda').onclick=()=>{calla();const v=nuevoBoton('Video con música',hazVideo,'btn'),i=nuevoBoton('Imagen de esta parte',hazImagen,'btn line');alto=false;if(A.musica==='nada')v.textContent='Video';abreHoja(h('h2','Guarda tu anuncio'),h('p','Se guarda gratis y lleva la marca de Chispa. Sin marca y en Full HD se paga, y te confirmamos el precio por WhatsApp.'),v,i)};
$('#cierrahoja').onclick=()=>{cierraHoja();sigue()};const sigue=()=>{haciendo=false;if(dlg.open&&A){fin=false;t0=performance.now();vivo=false;corre()}};
async function entrega(b,n,esVideo){liga=URL.createObjectURL(b);const m=document.createElement(esVideo?'video':'img');m.src=liga;if(esVideo){m.controls=m.loop=m.autoplay=m.playsInline=true;m.muted=true}else m.alt='Tu anuncio con la marca de Chispa';
 const F=new File([b],n,{type:b.type}),comp=navigator.canShare&&navigator.canShare({files:[F]})&&matchMedia('(pointer:coarse)').matches,X=[h('h2',esVideo?'Tu video está listo':'Tu imagen está lista'),m];
 const baja=async()=>{if(window.CHISPA_GUARDA)return CHISPA_GUARDA(n,b);const a=h('a');a.href=liga;a.download=n;document.body.append(a);a.click();a.remove()};
 if(comp)X.push(nuevoBoton('Guardar o compartir',()=>navigator.share({files:[F]}).catch(e=>{if(e.name!=='AbortError')baja()}),'btn'));else X.push(nuevoBoton('Guardar',baja,'btn'));
 if(integrado)X.push(h('p','Si no se guarda, toca los tres puntitos de arriba y abre la página en tu navegador.'));const q=h('a','Lo quiero sin marca de agua');q.className='btn line';q.href=$('#quieroad').href;q.target='_blank';q.rel='noopener';X.push(q);abreHoja(...X)}
function hazImagen(){const t=(performance.now()-t0)/1000*A.vel;haciendo=true;let j=0;while(j<ESC.length-1&&t>=ESC[j+1].t0+ESC[j].dt*.5)j++;const e=ESC[j],i=j?ESC[j-1].t0+ESC[j-1].d:0,q=Math.min(Math.max(t,i+e.r.ent*.9),j<ESC.length-1?e.t0+e.d-e.dt-.02:1e9);cuadro(q,2);cv.toBlob(b=>b?entrega(b,nArch('.png'),false):abreHoja(h('h2','No se pudo hacer la imagen'),h('p','Vuelve a intentarlo.')),'image/png')}
async function codecs(){if(!('VideoEncoder'in window))return null;for(const c of['avc1.64001F','avc1.4D401F','avc1.42E01F','avc1.42001F','avc1.640028']){const o={codec:c,width:W,height:H,bitrate:4e6,framerate:30,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(o)).supported)return o}catch(e){}}return null}
async function pista(dur){ // la misma música, hecha de una vez y guardada junto con el video
 if(A.musica==='nada'||!('AudioEncoder'in window)||!window.OfflineAudioContext)return null;const o={codec:CHISPA.audio||'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:128000};
 try{if(!(await AudioEncoder.isConfigSupported(o)).supported)return null;const x=new OfflineAudioContext(2,Math.ceil(dur*48000),48000),s=x.createGain();s.gain.value=.5;s.connect(x.destination);compone(x,s,.05,total/A.vel);return{o,b:await x.startRendering()}}catch(e){return null}}
async function hazVideo(){const o=await codecs();if(!o){abreHoja(h('h2','Este navegador no puede hacer el video'),h('p','Abre la página en Chrome o Safari, o guarda la imagen.'),nuevoBoton('Guardar la imagen',hazImagen,'btn'));return}
 haciendo=true;alto=false;const ba=h('b'),bl=h('div',ba),tx=h('p','Dibujando tu anuncio');bl.className='avance';abreHoja(h('h2','Haciendo tu video'),bl,tx,nuevoBoton('Cancelar',()=>{cierraHoja();sigue()},'btn line'));
 let en,ea;try{await trae('mp4.js');const F=30,dur=total/A.vel+.8,N=Math.round(dur*F),pi=await pista(dur);if(alto)return;
  const mx=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:F},...(pi?{audio:{codec:pi.o.codec==='opus'?'opus':'aac',numberOfChannels:2,sampleRate:48000}}:{}),fastStart:'in-memory'});let mal=null;
  en=new VideoEncoder({output:(k,m)=>mx.addVideoChunk(k,m),error:e=>{mal=e}});en.configure(o);
  if(pi){ea=new AudioEncoder({output:(k,m)=>mx.addAudioChunk(k,m),error:e=>{mal=e}});ea.configure(pi.o);const n=pi.b.length,P=4800;for(let i=0;i<n;i+=P){const c=Math.min(P,n-i),d=new Float32Array(c*2);d.set(pi.b.getChannelData(0).subarray(i,i+c));d.set(pi.b.getChannelData(1).subarray(i,i+c),c);const a=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:c,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data:d});ea.encode(a);a.close()}}
  let ti=0;for(let n=0;n<N&&!alto&&!mal;n++){cuadro(n/F*A.vel,1);const f=new VideoFrame(cv,{timestamp:Math.round(n*1e6/F),duration:Math.round(1e6/F)});en.encode(f,{keyFrame:n%(F*2)===0});f.close();if(en.encodeQueueSize>6)while(en.encodeQueueSize>2&&!mal&&!alto)await espera(4);if(performance.now()-ti>60){ti=performance.now();ba.style.width=100*n/N+'%';tx.textContent=Math.round(100*n/N)+' % de '+Math.round(dur)+' segundos';await espera(0)}}
  if(alto)return;if(mal)throw mal;await en.flush();if(ea)await ea.flush();mx.finalize();if(alto)return;await entrega(new Blob([mx.target.buffer],{type:'video/mp4'}),nArch('.mp4'),true)}
 catch(e){if(!alto)abreHoja(h('h2','Se atoró el video'),h('p','Quita un producto o vuelve a intentarlo. La imagen sí se puede guardar.'),nuevoBoton('Guardar la imagen',hazImagen,'btn'))}finally{for(const x of[en,ea])try{if(x&&x.state!=='closed')x.close()}catch(e){}}}

// ----- eventos -----
const envia=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.target.form.requestSubmit()}};$('#neg').onkeydown=envia;$('#libre').onkeydown=envia;
$('#neg').addEventListener('focus',()=>motor().catch(()=>{}),{once:true});
$('#gancho').onsubmit=e=>{e.preventDefault();const v=$('#neg').value.trim();if(!v){$('#neg').focus();$('#neg').placeholder='Escribe aquí tu negocio, qué vendes y a cuánto';return}$('#neg').blur();hace(v,true)};
document.querySelectorAll('[data-anuncio]').forEach(b=>b.onclick=()=>hace(b.dataset.anuncio,true));
$('#vacio').onclick=()=>{const n=$('#neg');n.scrollIntoView({block:'center',behavior:SIN?'auto':'smooth'});setTimeout(()=>n.focus({preventScroll:true}),SIN?0:450)};
$('#pedir').onsubmit=e=>{e.preventDefault();const v=$('#libre').value.trim();if(!v){$('#libre').focus();return}$('#libre').value='';$('#libre').blur();hace(v,false)};
$('#otra').onclick=()=>{dlg.classList.add('viendo');reproduce()};$('#detalles').onclick=()=>dlg.classList.remove('viendo');
$('#cierra').onclick=()=>dlg.close();dlg.onclose=()=>{vez++;vivo=false;haciendo=false;calla();cierraHoja();dlg.classList.remove('cargando','viendo')};
$('#mudo').onclick=()=>{mudo=!mudo;$('#mudo').setAttribute('aria-pressed',mudo);$('#mudo').setAttribute('aria-label',mudo?'Poner sonido':'Quitar sonido');if(sal)sal.gain.value=mudo?0:.5};
document.addEventListener('visibilitychange',()=>{if(document.hidden)calla()});
})();
