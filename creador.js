// ===== Creador de anuncios: el cliente pide con texto, ajusta los detalles y ve su anuncio =====
(()=>{
const{$,wa,SIN,nombra}=CHISPA;
const dlg=$('#anuncio'),cv=$('#lienzo'),g=cv.getContext('2d'),W=720,H=1280,TAU=Math.PI*2;
const LET={est:['Fuerte','900 100px Anybody','est'],bri:['Brinca','100px Bagel','bri'],foc:['Enfoca','100px Abril','foc'],gir:['Gira','100px Anton','gir'],fir:['Firma','100px Pinyon','fir'],pix:['Teclea','100px Silk','pix']};
const EFE={chispas:'Chispas',confeti:'Confeti',corazones:'Corazones',estrellas:'Estrellas',fuego:'Fuego',burbujas:'Burbujas',nieve:'Nieve',nada:'Ninguno'},MUS={fuerte:'Con ritmo',cumbia:'Cumbia',suave:'Suave',nada:'Sin música'};
let A=null,ESC=[],total=0,t0=0,vivo=false,fin=false,mudo=false,au=null,sal=null,vez=0;

// ----- utilidades de dibujo -----
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sale=x=>1-(1-lim(x))**3,rebota=x=>{x=lim(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},azar=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const {mezcla,contraste}=PEDIDO;
function sobre(f,no){const c=A.col.filter(x=>x!==f&&x!==no&&contraste(x,f)>=3.2);return(PEDIDO.luz(f)<.05&&c.find(x=>contraste(x,f)>=4.5))||c[0]||(contraste('#FFFFFF',f)>contraste('#120E12',f)?'#FFFFFF':'#120E12')}
function parte(t,k){const p=t.split(/\s+/),R=[];p.forEach(x=>R.push(x));while(R.length>k){let m=0,b=1e9;for(let i=0;i<R.length-1;i++){const l=R[i].length+R[i+1].length;if(l<b){b=l;m=i}}R.splice(m,2,R[m]+' '+R[m+1])}return R}
// Prueba uno, dos, tres renglones y se queda con la letra más grande que cabe en la caja
function acomoda(t,fu,w,h){let mejor=null;const n=t.split(/\s+/).length;for(let k=1;k<=Math.min(4,n);k++){const R=parte(t,k);g.font=fu;const m=Math.max(...R.map(r=>g.measureText(r).width),1),s=Math.min(w/m*100,h/(R.length*1.06)/1);if(!mejor||s>mejor.s*1.04)mejor={R,s}}return mejor}
const cuerpo=(fu,s)=>fu.replace('100px',s.toFixed(1)+'px');
// Texto con vida: x,y es el centro de la caja; t son segundos desde que entra
function texto(txt,e,x,y,w,h,t,c,c2){
 if(!txt)return;const[, fu]=LET[e];if(e==='est'||e==='gir'||e==='pix')txt=txt.toUpperCase();const{R,s}=acomoda(txt,fu,w,Math.min(h,330*Math.max(1,txt.split(' ').length)));
 const paso=s*(e==='fir'?1.02:1.06);let n=0;const N=[...txt].length;g.save();g.textAlign='left';g.textBaseline='alphabetic';g.font=cuerpo(fu,s);
 const alto=e==='fir'?.3:.36;R.forEach((r,q)=>{const an=g.measureText(r).width,yy=y+(q-(R.length-1)/2)*paso+s*alto;let xx=x-an/2;
  if(e==='fir'){const p=lim((t-q*.35)/.9);g.save();g.beginPath();g.rect(xx-s*.3,yy-s*1.2,(an+s*.6)*p,s*1.9);g.clip();g.fillStyle=c;g.fillText(r,xx,yy);g.restore();return}
  const L=[...r];let pre='';L.forEach(ch=>{const x0=xx+g.measureText(pre).width;pre+=ch;const cw=xx+g.measureText(pre).width-x0,k=n++,d=Math.min(.05,.7/N);if(ch===' ')return;let p=(t-k*d)/.5;if(e==='pix')p=t>=k*Math.min(.07,1/N)?1:0;if(p<=0)return;
   g.save();g.translate(x0+cw/2,yy-s*.35);const vive=Math.max(0,t-1);
   if(e==='bri'){const b=rebota(p);g.translate(0,(b-1)*s*1.3-Math.abs(Math.sin(vive*4+k*.5))*s*.07*lim(vive));g.scale(1+.12*(1-lim(p)),lim(.6+.4*b,.3,1.2))}
   else if(e==='est'){const q2=rebota(p),o=vive?1+Math.sin(vive*3.2-k*.7)*.07:1;g.scale(Math.max(.04,q2)*o,1)}
   else if(e==='gir'){const q2=sale(p);g.rotate((1-q2)*-3.5+Math.sin(vive*2.6+k)*.05*lim(vive));g.scale(q2,q2)}
   else if(e==='foc'){const q2=sale(p),o=(1-q2)*s*.22+s*.018*(1+Math.sin(vive*2.4));g.globalAlpha=q2;g.scale(1.5-.5*q2,1.5-.5*q2);if(c2){g.fillStyle=c2;g.fillText(ch,-cw/2+o,s*.35)}}
   g.fillStyle=c;g.fillText(ch,-cw/2,s*.35);g.restore()});
  if(e==='pix'&&q===R.length-1&&Math.sin(t*9)>0){g.fillStyle=c;g.fillRect(xx+an+s*.08,yy-s*.7,s*.42,s*.72)}});g.restore()}
function caja(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function estrella(x,y,r,n,k,a){g.beginPath();for(let i=0;i<n*2;i++){const q=i%2?r*k:r,b=a+i/n*Math.PI;g.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}g.closePath()}
function boton(t,x,y,w,fondo,tt,mx=46){const p=rebota(tt/.45);if(tt<=0)return;g.font='800 100px Inter';const s=Math.min(mx,(w-70)/g.measureText(t).width*100),an=g.measureText(t).width*s/100+76,al=s*2.1;g.save();g.translate(x,y);const l=p*(1+Math.max(0,Math.sin(tt*6))*.035);g.scale(l,l);g.fillStyle=fondo;caja(-an/2,-al/2,an,al,al*.28);g.fill();g.font=`800 ${s}px Inter`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=sobre(fondo);g.fillText(t,0,s*.05);g.restore()}

// ----- fondos y efectos -----
function fondo(k,f,t){g.fillStyle=f;g.fillRect(0,0,W,H);const o=mezcla(f,A.col.find(c=>c!==f)||'#FFFFFF',.17);g.fillStyle=o;k%=5;
 if(k===0){g.save();g.translate(W/2,H/2);g.rotate(t*.18);for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,900,i/14*TAU,(i+.5)/14*TAU);g.fill()}g.restore()}
 else if(k===1){const q=90,d=t*50%q;for(let y=-1;y<16;y++)for(let x=-1;x<10;x++){g.beginPath();g.arc(x*q+(y%2?q/2:0)+d,y*q+d,15+7*Math.sin(t*2+x+y),0,TAU);g.fill()}}
 else if(k===2){g.save();g.translate(W/2,H/2);g.rotate(-.5);const d=t*90%160;for(let x=-1200;x<1200;x+=160)g.fillRect(x+d,-1200,80,2400);g.restore()}
 else if(k===3){for(let q=0;q<5;q++){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=24)g.lineTo(x,H*(.18+q*.2)+Math.sin(x/110+t*1.6+q*1.7)*46);g.lineTo(W,H*(.28+q*.2));for(let x=W;x>=0;x-=24)g.lineTo(x,H*(.27+q*.2)+Math.sin(x/110+t*1.6+q*1.7)*46);g.closePath();g.fill()}}
 else for(let q=5;q>0;q--){g.fillStyle=q%2?o:f;g.beginPath();g.arc(W/2,H/2,(q*170+t*60%340)*.9,0,TAU);g.fill()}}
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

// La marca de agua se pinta al final de cada cuadro, en los mismos pixeles del anuncio.
function marca(t){g.save();g.textAlign='center';g.textBaseline='middle';g.translate(W/2,H/2);g.rotate(-.48);g.font='900 58px Inter';const d=t*14%230;g.lineWidth=2;
 for(let y=-5;y<=5;y++)for(let x=-2;x<=2;x++){const px=x*400+(y%2?200:0),py=y*150+d*.65-75;g.globalAlpha=.24;g.fillStyle='#FFFFFF';g.fillText('chispa',px,py);g.globalAlpha=.3;g.strokeStyle='#120E12';g.strokeText('chispa',px,py)}g.restore();
 // y un sello sólido que cambia de lugar para que no se pueda recortar
 const n=Math.floor(t/2.6)%2&&!(innerWidth<821&&dlg.classList.contains('viendo')),y=n?H-64:64,p=SIN?1:rebota((t%2.6)/.4);g.save();g.translate(W/2,y);g.scale(p,p);g.fillStyle='#FF2E93';caja(-215,-32,430,64,18);g.fill();g.fillStyle='#120E12';g.font='800 27px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('Muestra de Chispa Studio',0,1);g.restore()}

// ----- guion: cada dato del pedido se vuelve una escena -----
function guion(){const c=A.col,E=[],e=A.letra,nom=A.nombre||'Tu negocio';
 E.push({k:'gancho',d:1.7,f:c[1],p:(t,f)=>texto(A.gancho,e==='fir'?'foc':e,W/2,H/2,W*.84,H*.42,t,sobre(f),A.col.find(x=>x!==f&&x!==sobre(f)))});
 E.push({k:'nombre',d:2.2,f:c[0],p:(t,f)=>texto(nom,e,W/2,H/2,W*.86,H*.5,t,sobre(f),A.col.find(x=>x!==f&&x!==sobre(f)))});
 A.prod.filter(p=>p.n).forEach((p,i)=>E.push({k:'prod'+i,d:p.foto?2.3:1.9,f:c[(i+2)%3],p:(t,f)=>{const s=sobre(f),pc=A.col.find(x=>x!==f&&contraste(x,f)>1.5)||s;
  if(p.foto){const r=sale(t/.5),l=600;g.save();g.translate(W/2,470+(1-r)*900);g.rotate(-.05+(1-r)*.5+Math.sin(t*1.6)*.012);g.fillStyle='#FFFFFF';caja(-l/2-14,-l/2-14,l+28,l+28,38);g.fill();caja(-l/2,-l/2,l,l,28);g.clip();const im=p.foto,z=l*(1.04+t*.05),m=Math.min(im.width,im.height);g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,-z/2,-z/2,z,z);g.restore();
   texto(p.n,e,W/2,p.p?905:960,W*.86,200,t-.25,s,null);if(p.p)precio(p.p,W/2+175,730,132,t-.55,pc)}
  else{texto(p.n,e,W/2,p.p?430:H/2,W*.84,p.p?360:H*.45,t,s,null);if(p.p)precio(p.p,W/2,830,250,t-.35,pc)}}}));
 A.extra.filter(Boolean).slice(0,3).forEach((x,i)=>E.push({k:'extra',d:1.9,f:c[i%2?0:1],p:(t,f)=>{const s=sobre(f);texto(x,e==='fir'?'foc':e==='pix'?'pix':'gir',W/2,H/2,W*.84,H*.46,t,s,null)}}));
 E.push({k:'frase',d:1.7,f:c[2],p:(t,f)=>texto(A.frase,e==='foc'?'bri':'foc',W/2,H/2,W*.84,H*.36,t,sobre(f),A.col.find(x=>x!==f&&x!==sobre(f)))});
 E.push({k:'final',d:3,f:c[0],p:(t,f)=>{const s=sobre(f),b=A.col.find(x=>x!==f&&x!==s&&contraste(x,f)>1.5)||s,D=[A.tel,A.hora,A.lugar].filter(Boolean),y0=D.length?400:470;texto(nom,e,W/2,y0,W*.84,H*.36,t,s,null);boton(A.boton||'Pide hoy',W/2,D.length?735:830,W*.86,b,t-.6);
  D.forEach((x,i)=>{const p=sale((t-.8-i*.12)/.4);if(p<=0)return;const tel=x===A.tel;g.save();g.globalAlpha=p;g.font=`800 100px Inter`;const z=Math.min(tel?66:38,W*.86/g.measureText(x).width*100);g.font=`800 ${z}px Inter`;g.textAlign='center';g.fillStyle=s;g.fillText(x,W/2,895+(A.tel&&!tel?20:0)+i*68+(1-p)*40);g.restore()})}});
 return E}
function precio(p,x,y,r,t,c){if(t<=0)return;const q=rebota(t/.45);g.save();g.translate(x,y);g.rotate(-.1+Math.sin(t*2.2)*.05+(1-q)*-1.5);g.scale(q,q);g.fillStyle=c;estrella(0,0,r,16,.84,t*.25);g.fill();g.font='100px Anton';const s=Math.min(r*.95,r*1.42/g.measureText(p).width*100);g.font=s+'px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle=sobre(c);g.fillText(p,0,s*.06);g.restore()}

function cuadro(t){try{escena(t)}finally{marca(t)}}
function escena(t){
 let i=0,a=0;while(i<ESC.length-1&&t>=a+ESC[i].d){a+=ESC[i].d;i++}const E=ESC[i],l=t-a,ve=(k,x)=>{fondo(k,ESC[k].f,t);ESC[k].p(SIN?9:x,ESC[k].f)};
 const q=sale(l/.36);if(i&&q<1&&!SIN){ve(i-1,ESC[i-1].d+l);g.save();g.beginPath();if(i%3===0)g.arc(W/2,H/2,q*760,0,TAU);else if(i%3===1)g.rect(0,H*(1-q),W,H);else g.rect(W*(1-q),0,W,H);g.clip();ve(i,l);g.restore()}else ve(i,l);
 efecto(t,E.f);if(!fin){g.fillStyle=sobre(E.f);g.fillRect(0,H-12,W*lim(t/total),12)}}
function anda(ahora){if(!vivo)return;const t=(ahora-t0)/1000*A.vel;if(t>=total&&!fin){fin=true;dlg.classList.remove('viendo')}try{cuadro(Math.max(0,t))}catch(e){vivo=false;throw e}requestAnimationFrame(anda)}

// ----- música hecha en el momento, según el estilo y la duración -----
function calla(){if(sal){try{sal.gain.setTargetAtTime(0,au.currentTime,.03)}catch(e){}const s=sal;setTimeout(()=>s.disconnect(),150);sal=null}}
function toca(dur){calla();if(A.musica==='nada')return;try{au=au||new AudioContext();au.resume();sal=au.createGain();sal.gain.value=mudo?0:.5;sal.connect(au.destination);const T=au.currentTime+.05;
 const tono=(t,f,v,d,ti='sine',f2)=>{const o=au.createOscillator(),n=au.createGain();o.type=ti;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(sal);o.start(t);o.stop(t+d)};
 const rb=au.createBuffer(1,au.sampleRate*.12,au.sampleRate),b=rb.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*(1-i/b.length)**3;const plato=(t,v)=>{const s=au.createBufferSource(),n=au.createGain();s.buffer=rb;n.gain.value=v;s.connect(n).connect(sal);s.start(t)};
 const m=A.musica,p=(m==='cumbia'?.3:m==='suave'?.42:.25)/A.vel,F=[[220,277,330],[294,370,440],[330,415,494],[220,277,330]];
 for(let n=0;n*p<dur;n++){const t=T+n*p,c=F[Math.floor(n/8)%4];
  if(m==='cumbia'){if(n%4===0)tono(t,130,.8,.2,'sine',45);if(n%4!==1)tono(t,c[[0,0,2,1][n%4]]/2,.28,.24,'triangle');plato(t,.12);plato(t+p/2,.3);plato(t+p*.75,.14);if(n%2)c.forEach(f=>tono(t,f*2,.05,.12,'square'))}
  else if(m==='suave'){tono(t,c[[0,1,2,1][n%4]]*2,.2,1.1,'triangle');if(n%8===0)c.forEach(f=>tono(t,f/1,.09,3))}
  else{if(n%2===0)tono(t,170,.9,.22,'sine',42);if(n%4===2)plato(t,.5);plato(t+p/2,.13);tono(t,c[n%3]*(n%4?1:.5),.1,.17,'square')}}
 tono(T+dur,220,.5,.7,'triangle');tono(T+dur,554,.2,.9,'triangle')}catch(e){}}

// ----- reproducir -----
function arma(){ESC=guion();total=ESC.reduce((a,e)=>a+e.d,0)}
function corre(){if(!vivo){vivo=true;requestAnimationFrame(anda)}}
function reproduce(){arma();fin=false;t0=performance.now();toca(total/A.vel);corre()}
function muestra(k){ // tras editar un detalle, enseña la escena donde sale
 arma();calla();let a=0;for(const e of ESC){if(e.k===k)break;a+=e.d}if(a>=total)a=0;t0=performance.now()-(a+.05)/A.vel*1000;fin=false;corre()}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function hace(txt,nuevo){const mia=++vez;calla();vivo=false;if(!dlg.open){dlg.showModal();dlg.focus()}dlg.classList.add('cargando','viendo');
 const r=PEDIDO.lee(txt,nuevo?null:A),N=r.notas;$('#paso').textContent=nuevo?'Leyendo tu pedido':'Haciendo el cambio';
 const letras=Promise.all([...Object.values(LET).map(l=>l[1]),'800 100px Inter','900 100px Inter'].map(f=>document.fonts.load(f,'Añ$1')));
 for(const n of N.slice(0,5)){await espera(330);if(mia!==vez)return;$('#paso').textContent=n}await Promise.all([Promise.race([letras,espera(4000)]),espera(450)]);if(mia!==vez||!dlg.open)return;
 A=r.s;llena();$('#nota').textContent=N.length?(nuevo?'Entendí esto. ':'')+N.join('. ')+'.':nuevo?'No encontré datos en tu texto. Llena los campos de abajo o escribe algo como: Tacos Beto, asada a $25, rojo con amarillo.':'No entendí ese cambio. Prueba con: agrega flanes a $30, ponlo azul, que gire, con confeti. También puedes cambiarlo abajo.';
 if(A.nombre)nombra(A.nombre);dlg.classList.remove('cargando');if(!N.length)dlg.classList.remove('viendo');reproduce()}

// ----- panel de detalles -----
const IC={foto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'};
function chips(id,ops,k,al){const c=$(id);c.textContent='';Object.entries(ops).forEach(([v,n])=>{const b=document.createElement('button');b.type='button';b.textContent=Array.isArray(n)?n[0]:n;if(Array.isArray(n))b.style.fontFamily=n[1].split('px ')[1];b.setAttribute('aria-pressed',A[k]===v);b.onclick=()=>{A[k]=v;[...c.children].forEach(o=>o.setAttribute('aria-pressed',o===b));al();manda()};c.append(b)})}
function prods(){const c=$('#prods');c.textContent='';A.prod.forEach((p,i)=>{const d=document.createElement('div');d.className='prod';const q=i+1;d.innerHTML=`<label class="foto">${IC.foto}<input type="file" accept="image/*" aria-label="Foto del producto ${q}"></label><input maxlength="34" placeholder="Producto" aria-label="Producto ${q}" autocomplete="off"><input maxlength="10" placeholder="$0" inputmode="decimal" aria-label="Precio del producto ${q}" autocomplete="off"><button type="button" class="quita" aria-label="Quitar producto ${q}">${IC.x}</button>`;
  const[fo,n,pr,x]=d.children,pinta=()=>{if(p.foto){fo.classList.add('si');fo.style.backgroundImage=`url(${p.foto.toDataURL('image/jpeg',.6)})`}};n.value=p.n;pr.value=p.p;pinta();
  n.oninput=()=>{p.n=n.value.trim();edita('prod'+i)};pr.oninput=()=>{const v=pr.value.trim();p.p=/^\d[\d,.]*$/.test(v)?'$'+v:v;edita('prod'+i)};x.onclick=()=>{A.prod.splice(i,1);prods();edita('nombre');$('#mas').focus()};
  // La foto se queda en este equipo: se achica aquí y no se manda a ningún lado
  fo.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const R=new FileReader();R.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),z=document.createElement('canvas');z.width=im.width*k;z.height=im.height*k;z.getContext('2d').drawImage(im,0,0,z.width,z.height);p.foto=z;pinta();edita('prod'+i)};im.onerror=()=>$('#nota').textContent='Esa foto no se pudo abrir. Prueba con una en JPG o PNG.';im.src=R.result};R.readAsDataURL(f)};c.append(d)});$('#mas').hidden=A.prod.length>=5}
let rel;function edita(k){manda();clearTimeout(rel);rel=setTimeout(()=>muestra(k),260)}
const CAM={nombre:'nombre',gancho:'gancho',frase:'frase',boton:'final',tel:'final',lugar:'final',hora:'final'};
function llena(){for(const k in CAM)$('#c-'+k).value=A[k];$('#c-extra').value=A.extra.join('\n');prods();const c=$('#tonos');c.textContent='';['Fondo','Segundo','Tercero'].forEach((n,i)=>{const l=document.createElement('label'),x=document.createElement('input');x.type='color';x.value=A.col[i];l.append(n,x);x.oninput=()=>{A.col[i]=x.value.toUpperCase();A.colN=[];edita(i===1?'gancho':i===2?'frase':'nombre')};c.append(l)});
 chips('#letras',LET,'letra',()=>muestra('nombre'));chips('#efectos',EFE,'efecto',()=>muestra('nombre'));chips('#musicas',MUS,'musica',reproduce);manda()}
for(const k in CAM)$('#c-'+k).oninput=()=>{A[k]=$('#c-'+k).value.trim();A.propio[k]=1;if(k==='nombre')nombra(A.nombre);edita(CAM[k])};
$('#c-extra').oninput=()=>{A.extra=$('#c-extra').value.split('\n').map(x=>x.trim().slice(0,60)).filter(Boolean).slice(0,3);edita('extra')};
$('#mas').onclick=()=>{A.prod.push({n:'',p:''});prods();$('#prods').lastChild.children[1].focus()};
// El pedido completo viaja en el mensaje de WhatsApp
function manda(){const L=['Hola Chispa, hice este anuncio en su página y lo quiero sin marca de agua.',''],p=(a,b)=>b&&L.push(a+': '+b);p('Negocio',A.nombre);A.prod.filter(x=>x.n).forEach(x=>L.push('- '+x.n+(x.p?' '+x.p:'')+(x.foto?' (tengo la foto)':'')));p('Colores',(A.colN.length?A.colN:A.col).join(', '));p('Letra',LET[A.letra][0]);p('Efecto',EFE[A.efecto]);p('Música',MUS[A.musica]);p('Inicio',A.gancho);p('Frase',A.frase);p('Promos',A.extra.join(' / '));p('Botón',A.boton);p('Teléfono',A.tel);p('Dirección',A.lugar);p('Horario',A.hora);$('#quieroad').href=wa(L.join('\n'))}

// ----- eventos -----
const envia=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.target.form.requestSubmit()}};$('#neg').onkeydown=envia;$('#libre').onkeydown=envia;
$('#gancho').onsubmit=e=>{e.preventDefault();const v=$('#neg').value.trim();if(!v){$('#neg').focus();$('#neg').placeholder='Escribe aquí tu negocio, qué vendes y a cuánto';return}$('#neg').blur();hace(v,true)};
$('#pedir').onsubmit=e=>{e.preventDefault();const v=$('#libre').value.trim();if(!v){$('#libre').focus();return}$('#libre').value='';$('#libre').blur();hace(v,false)};
$('#otra').onclick=()=>{dlg.classList.add('viendo');reproduce()};$('#detalles').onclick=()=>dlg.classList.remove('viendo');
$('#cierra').onclick=()=>dlg.close();dlg.onclose=()=>{vez++;vivo=false;calla();dlg.classList.remove('cargando','viendo')};
$('#mudo').onclick=()=>{mudo=!mudo;$('#mudo').setAttribute('aria-pressed',mudo);$('#mudo').setAttribute('aria-label',mudo?'Poner sonido':'Quitar sonido');if(sal)sal.gain.value=mudo?0:.5};
document.addEventListener('visibilitychange',()=>{if(document.hidden)calla()});
})();
