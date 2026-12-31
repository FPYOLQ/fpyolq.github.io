/* Taller Chispa: motor de dibujo. Letras, efectos, movimientos, fondos y transiciones propios. */
'use strict';
const TC=(()=>{
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mz=(a,b,u)=>a+(b-a)*u;
const io=x=>{x=cl(x);return x*x*(3-2*x)}, eo=x=>{x=cl(x);return 1-Math.pow(1-x,4)};
const bk=(x,s=1.6)=>{x=cl(x)-1;return 1+(s+1)*x*x*x+s*x*x};
const el=x=>{x=cl(x);return x===0?0:x===1?1:1+Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.094)};
const bote=x=>{x=cl(x);const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
const azar=s=>{s=(s*2654435761)>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const hx=s=>{s=s.replace('#','');if(s.length===3)s=[...s].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(s.slice(i,i+2),16))};
const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const mezcla=(a,b,u)=>rgb(hx(a).map((v,i)=>mz(v,hx(b)[i],u)));
const lum=s=>{const v=hx(s).map(x=>(x/=255)<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contraste=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const opuesto=c=>contraste(c,'#ffffff')>=3?'#ffffff':'#17131a';
/* ---------------------------------------------------------------- letras */
let LETRAS=[],RUTA='letras/';const cargadas={};
const letra=i=>LETRAS.find(l=>l.id===i)||LETRAS[0];
const paq={},datos={};
const trae=k=>paq[k]||(paq[k]=new Promise(r=>{const s=document.createElement('script');s.src=RUTA+k+'.js';s.onload=()=>r(true);s.onerror=()=>{delete paq[k];r(false)};document.head.append(s)}));
function carga(i){return cargadas[i]||(cargadas[i]=trae(letra(i).t.replace(/ /g,'_')).then(()=>{const b=datos[i];if(!b)throw 0;const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));delete datos[i];return new FontFace('t-'+i,u.buffer).load()}).then(f=>{document.fonts.add(f);return true}).catch(()=>{delete cargadas[i];return false}))}
const fam=(i,z)=>`${z}px "t-${i}", "Arial Black", sans-serif`;
const UNIDA=new Set(['lobster','oleo','kaushan','yellowtail','pacifico','greatvibes','pinyon','parisienne','sacramento','allura','dancing','sansita']);
/* ---------------------------------------------------------------- efectos de letra: atras (sombra, borde) y frente (relleno) */
const tx=(c,s,x,y)=>c.fillText(s,x,y), st=(c,s,x,y,w)=>{c.lineWidth=w;c.strokeText(s,x,y)};
const vert=(c,y,z,p)=>{const g=c.createLinearGradient(0,y-z*.78,0,y+z*.12);p.forEach(([k,v])=>g.addColorStop(k,v));return g};
const encima=(c,f)=>{c.save();c.globalCompositeOperation='source-atop';f();c.restore()};
const EFECTOS={
 limpia:{n:'Limpia',f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y)}},
 sombra:{n:'Sombra dura',b(c,s,x,y,z,k){c.fillStyle=k.s;tx(c,s,x+z*.055,y+z*.055)},f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y)}},
 bloque:{n:'Bloque 3D',b(c,s,x,y,z,k){c.fillStyle=k.s;const n=Math.max(4,Math.round(z*.14));for(let i=n;i>0;i-=Math.max(1,n/40))tx(c,s,x+i,y+i)},f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y)}},
 rotulo:{n:'Rótulo',b(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle=k.s;c.fillStyle=k.s;const n=Math.max(4,Math.round(z*.09));for(let i=n;i>0;i-=Math.max(1,n/24)){tx(c,s,x-i,y+i);st(c,s,x-i,y+i,z*.05)}st(c,s,x,y,z*.05)},
  f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y);encima(c,()=>{c.fillStyle=k.a2;c.globalAlpha=.92;const m=lienzo(c.canvas.width,c.canvas.height),d=m.getContext('2d');d.font=c.font;d.fillStyle='#000';d.fillText(s,x,y);d.globalCompositeOperation='source-in';d.fillStyle=k.a2;d.fillRect(0,0,m.width,y-z*.36);c.drawImage(m,0,0);
   c.globalAlpha=.9;c.strokeStyle='#fff';c.lineCap='round';c.lineWidth=z*.018;c.beginPath();c.moveTo(0,y-z*.36);c.lineTo(c.canvas.width,y-z*.36);c.stroke()})}},
 calcomania:{n:'Calcomanía',b(c,s,x,y,z,k){c.lineJoin='round';c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=z*.08;c.shadowOffsetY=z*.05;c.strokeStyle=k.b;st(c,s,x,y,z*.2);c.restore()},f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y)}},
 borde:{n:'Borde grueso',b(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle=k.s;st(c,s,x,y,z*.14);st(c,s,x,y+z*.05,z*.14)},f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y)}},
 hueca:{n:'Hueca',f(c,s,x,y,z,k,e){c.lineJoin='round';if(e){c.fillStyle=k.l;tx(c,s,x,y)}else{c.strokeStyle=k.l;st(c,s,x,y,Math.max(1.5,z*.022))}}},
 eco:{n:'Eco',b(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle=k.l;for(let i=6;i>0;i--){c.globalAlpha=.16+.12*(6-i);st(c,s,x+z*.035*i,y+z*.05*i,Math.max(1.2,z*.014))}c.globalAlpha=1},f(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle=k.f;st(c,s,x,y,z*.05);c.fillStyle=k.l;tx(c,s,x,y)}},
 neon:{n:'Neón',b(c,s,x,y,z,k){c.save();c.shadowColor=k.l;c.fillStyle=k.l;for(const b of[.42,.22,.1]){c.shadowBlur=z*b;tx(c,s,x,y)}c.restore()},f(c,s,x,y,z,k){c.fillStyle=mezcla(k.l,'#ffffff',.72);tx(c,s,x,y);c.lineJoin='round';c.strokeStyle=k.l;st(c,s,x,y,Math.max(1,z*.014))}},
 inflada:{n:'Inflada',b(c,s,x,y,z,k){c.save();c.lineJoin='round';c.shadowColor='rgba(0,0,0,.32)';c.shadowBlur=z*.12;c.shadowOffsetY=z*.09;c.strokeStyle=c.fillStyle=k.l;st(c,s,x,y,z*.05);c.restore()},
  f(c,s,x,y,z,k){c.lineJoin='round';c.fillStyle=c.strokeStyle=k.l;st(c,s,x,y,z*.05);tx(c,s,x,y);const F=1e4,o=(col,b,dx,dy,w)=>encima(c,()=>{c.shadowColor=col;c.shadowBlur=z*b;c.shadowOffsetX=F+z*dx;c.shadowOffsetY=z*dy;c.strokeStyle='#000';st(c,s,x-F,y,z*w)});
   {const h=hx(mezclaHex(k.l,lum(k.f)<lum(k.l)?k.f:'#000000',.62));o(rgb(h,.85),.12,-.03,-.05,.06)}o('rgba(255,255,255,.62)',.10,.035,.055,.03);o('rgba(255,255,255,.75)',.03,.02,.035,.012)}},
 cromo:{n:'Cromo',b(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle='#10141f';st(c,s,x,y+z*.02,z*.08)},f(c,s,x,y,z){c.fillStyle=vert(c,y,z,[[0,'#ffffff'],[.28,'#b9c6da'],[.5,'#5b6a86'],[.53,'#1d2436'],[.62,'#7f8fae'],[.84,'#f6f9ff'],[1,'#9fadc6']]);tx(c,s,x,y);c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.85)';st(c,s,x,y,Math.max(1,z*.01))}},
 oro:{n:'Oro',b(c,s,x,y,z){c.fillStyle='#4a2f05';for(let i=Math.round(z*.05);i>0;i--)tx(c,s,x+i*.6,y+i)},f(c,s,x,y,z){c.fillStyle=vert(c,y,z,[[0,'#fff6cf'],[.3,'#f2c84b'],[.5,'#b67a12'],[.56,'#ffe9a0'],[.8,'#d99a22'],[1,'#8a5a0b']]);tx(c,s,x,y)}},
 degradado:{n:'Degradado',f(c,s,x,y,z,k,e){c.fillStyle=vert(c,y,z,e?[[0,k.l],[1,k.l]]:[[0,k.l],[1,k.a2]]);tx(c,s,x,y)}},
 marcatextos:{n:'Marcatextos',caja:'marca',f(c,s,x,y,z,k,e){c.fillStyle=e?opuesto(k.l):k.l;tx(c,s,x,y)}},
 etiqueta:{n:'Etiqueta',caja:'todas',f(c,s,x,y,z,k,e){c.fillStyle=opuesto(k.cj);tx(c,s,x,y)}},
 recorte:{n:'Recorte de revista',caja:'papel',letras:1,f(c,s,x,y,z,k,e,q){c.fillStyle=['#17131a','#17131a','#ffffff','#17131a','#c8202f'][q%5];tx(c,s,x,y)}},
 gis:{n:'Gis',f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y);const r=azar(s.length*31+s.charCodeAt(0));c.save();c.globalCompositeOperation='destination-out';for(let i=0;i<c.canvas.width*c.canvas.height/Math.max(18,z*.55);i++){c.globalAlpha=.25+.6*r();c.fillRect(r()*c.canvas.width,r()*c.canvas.height,z*.012+r()*z*.022,z*.008+r()*z*.012)}c.restore()}},
 leds:{n:'Puntos LED',f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y);const p=Math.max(3,z*.052),m=lienzo(c.canvas.width,c.canvas.height),d=m.getContext('2d');d.fillStyle='#000';for(let j=0;j<m.height/p;j++)for(let i=0;i<m.width/p;i++){d.beginPath();d.arc((i+.5)*p,(j+.5)*p,p*.42,0,7);d.fill()}c.save();c.globalCompositeOperation='destination-in';c.drawImage(m,0,0);c.restore()}},
 rayas:{n:'Rayada',b(c,s,x,y,z,k){c.lineJoin='round';c.strokeStyle=k.l;st(c,s,x,y,z*.05)},f(c,s,x,y,z,k){c.fillStyle=k.f;tx(c,s,x,y);encima(c,()=>{c.strokeStyle=k.l;c.lineWidth=z*.045;c.beginPath();for(let i=-c.canvas.height;i<c.canvas.width;i+=z*.09){c.moveTo(i,c.canvas.height);c.lineTo(i+c.canvas.height,0)}c.stroke()})}},
 estencil:{n:'Esténcil',f(c,s,x,y,z,k){c.fillStyle=k.l;tx(c,s,x,y);c.save();c.globalCompositeOperation='destination-out';c.translate(0,y-z*.36);c.rotate(-.06);c.fillRect(-50,-z*.028,c.canvas.width+100,z*.056);c.restore()}},
 foto:{n:'Con tu foto',foto:1,f(c,s,x,y,z,k){c.fillStyle=vert(c,y,z,[[0,k.l],[1,k.a2]]);tx(c,s,x,y)}},
};
/* ---------------------------------------------------------------- acomodo */
const med=lienzo(8,8).getContext('2d');
function palabras(t,may){let e=0;return t.split('\n').map(l=>{const o=[];l.split(/\s+/).filter(Boolean).forEach(w=>{const a=w.startsWith('*')||/^[¿¡"“]+\*/.test(w);if(a)e=1;const z=w.replace(/\*/g,'');if(z)o.push({t:may?z.toUpperCase():z,e:e});if(/\*[?!.,;:…"”]*$/.test(w)&&w.replace(/[^*]/g,'').length>(a?1:0))e=0;else if(a&&w.replace(/[^*]/g,'').length>1)e=0});e=0;return o}).filter(l=>l.length)}
function mide(l,i,z=100){med.font=fam(i,z);return med.measureText(l).width}
function acomoda(E,W,H){
 const ef=EFECTOS[E.efecto]||EFECTOS.limpia,f1=E.letra,f2=E.letra2||E.letra,ff=w=>w.e?f2:f1;
 let L=palabras(E.texto||' ',E.may);if(!L.length)L=[[{t:' ',e:0}]];
 const esp=.26*100*(ef.caja==='todas'||ef.caja==='papel'?1.35:1),an=l=>l.reduce((a,w)=>a+w.w,0)+esp*(l.length-1);
 L.forEach(l=>l.forEach(w=>{w.w=mide(w.t,ff(w))*(ef.letras?1.22:1)}));
 med.font=fam(f1,100);const m=med.measureText(E.may||/^[^a-záéíóúñ]*$/.test(E.texto)?'ÁH':'ÁHgp'),as=m.actualBoundingBoxAscent,de=Math.max(0,m.actualBoundingBoxDescent),cap=med.measureText('H').actualBoundingBoxAscent;
 const il=(E.inter||1),ar=(MOVS[E.mov]||{}).aro,lh=(as+de+(de<8?10:2)+(ef.caja==='todas'||ef.caja==='papel'?22:0))*il,mw=W*(ar?.56:E.ancho||.86),mh=ar?W*.5:H*(E.alto||.62);
 const tam=q=>Math.min(mw/Math.max(...q.map(an)),mh/(q.length*lh/100)/100,W*.0042);
 if(L.length===1&&L[0].length>1){// parte solo el texto para que la letra quede lo mas grande posible
  const w=L[0];let mejor=L,z=tam(L)*1.06;for(let n=2;n<=Math.min(7,w.length);n++){const T=an(w)/n;let q=[[]],a=0;w.forEach((p,i)=>{const c=q[q.length-1];if(c.length&&q.length<n&&a+p.w*.5>T){q.push([p]);a=p.w+esp}else{c.push(p);a+=p.w+esp}});const k=tam(q);if(k>z){z=k*1.04;mejor=q}}L=mejor}
 const S=tam(L)*(E.tam||1)*100,k=S/100,hh=L.length*lh*k,y0=H*(E.y===undefined?.5:E.y)-hh/2,U=[],G=[];
 L.forEach((l,li)=>{const a=an(l)*k;let x=E.alin==='izq'?W*(1-(E.ancho||.86))/2:(W-a)/2;const base=y0+li*lh*k+as*k+(lh-as-de-(de<8?10:2))*k/2;G.push({x,w:a,base,top:base-as*k,bot:base+de*k+S*.04});l.forEach((w,wi)=>{U.push({t:w.t,e:w.e,f:ff(w),x,base,w:w.w*k,li,wi,wg:U.length});x+=(w.w+esp)*k})});
 return{S,cap:cap*k,U,G,cx:W/2,cy:y0+hh/2,hh,ww:Math.max(...L.map(an))*k,lh:lh*k,ef}}
/* ---------------------------------------------------------------- piezas ya pintadas */
function pinta(t,f,z,ef,k,e,q){
 const w=mide(t,f,z),p=z*.42,a=lienzo(w+2*p,z*1.75+p),b=lienzo(a.width,a.height),x=p,y=z*1.12+p*.35;
 for(const[c,m]of[[a,'b'],[b,'f']]){const d=c.getContext('2d');d.font=fam(f,z);d.textBaseline='alphabetic';if(ef[m])ef[m](d,t,x,y,z,k,e,q);if(m==='b'&&!ef.b)c.vacia=1}
 return{a,b,ox:x,oy:y,w}}
function arma(E,W,H,foto){
 const A=acomoda(E,W,H),c=E.color,M=MOVS[E.mov]||MOVS.sube,ef=A.ef,porL=(M.u==='letra'&&!A.U.some(u=>UNIDA.has(u.f)))||ef.letras,P=[],mem=new Map();
 const otra=(l,s)=>contraste(l,s)>=1.6?s:contraste(l,l===c[2]?c[1]:c[2])>=1.6?(l===c[2]?c[1]:c[2]):opuesto(l);
 const K=e=>({l:e?c[2]:c[1],a:c[2],a2:c[2]===c[1]||e?mezclaHex(e?c[2]:c[1],c[0],.45):c[2],s:otra(e?c[2]:c[1],c[3]),f:c[0],b:contraste(e?c[2]:c[1],'#ffffff')<1.7?(contraste('#ffffff',c[3])>3?c[3]:'#17131a'):'#ffffff',cj:e?c[2]:lum(c[0])<.4?'#ffffff':'#17131a'});
 const pieza=(t,f,e,q=0)=>{const i=t+'|'+f+'|'+e+'|'+(ef.letras?q%5:0);if(!mem.has(i))mem.set(i,pinta(t,f,A.S,ef,K(e),e,q));return mem.get(i)};
 A.U.forEach(u=>{
  if(!porL)P.push({...u,s:pieza(u.t,u.f,u.e,u.wg),cx:u.x+u.w/2,cy:u.base-A.cap/2,wL:u.w,gi:P.length});
  else{const kk=ef.letras?1.22:1;[...u.t].forEach((ch,i)=>{const x=mide(u.t.slice(0,i),u.f,A.S)*kk,w=mide(u.t.slice(0,i+1),u.f,A.S)*kk-x;P.push({...u,t:ch,s:pieza(ch,u.f,u.e,P.length),x:u.x+x+w*(1-1/kk)/2,cx:u.x+x+w/2,cy:u.base-A.cap/2,wL:w,gi:P.length})})}});
 P.forEach((p,i)=>{p.i=M.u==='linea'?p.li:M.u==='bloque'?0:M.u==='palabra'?p.wg:i;const r=azar(i*7+13);p.r=[r()-.5,r()-.5,r()-.5,r()]});
 const n=1+Math.max(...P.map(p=>p.i));let paso=M.paso*(E.ritmo?1/E.ritmo:1);if(paso*n>2.2)paso=2.2/n;
 const pw=c[2];return{E,W,H,A,P,M,n,paso,ent:paso*(n-1)+M.dur,pieza,K,foto,cj:pw}}
const mezclaHex=(a,b,u)=>'#'+hx(a).map((v,i)=>Math.round(mz(v,hx(b)[i],u)).toString(16).padStart(2,'0')).join('');
/* ---------------------------------------------------------------- movimientos. u: tiempo desde que entra la pieza */
const ABC='ABCDEFGHJKLMNPRSTUVXYZ0123456789';
const MOVS={
 golpe:{n:'Golpe',u:'palabra',paso:.17,dur:.3,f:(u,p,q)=>{const e=eo(u/.22);return{s:(1+(1-e)*1.1)*(1+.04*Math.exp(-8*u)*Math.sin(u*38)),r:(1-e)*(p.i%2?.12:-.12),a:cl(u/.06)}}},
 rebote:{n:'Rebote',u:'letra',paso:.045,dur:.6,f:(u,p,q)=>({s:Math.max(.01,el(u/.6)),y:q.S*.22*(1-cl(u/.2)),r:(p.i%2?.05:-.05)*Math.exp(-5*u)*Math.cos(u*16),a:cl(u/.05)})},
 sube:{n:'Sube',u:'letra',paso:.028,dur:.5,clip:1,f:(u,p,q)=>({y:(1-eo(u/.5))*q.lh*1.05,r:.12*(1-eo(u/.5)),a:u>0?1:0})},
 cae:{n:'Cae y rebota',u:'letra',paso:.055,dur:.85,f:(u,p,q)=>{const e=bote(u/.8);return{y:-(1-e)*q.H*.55,sy:1-.22*Math.max(0,1-Math.abs(u-.29)/.07),r:p.r[0]*.7*(1-cl(u/.75)),a:cl(u/.05)}}},
 maquina:{n:'Máquina',u:'letra',paso:.06,dur:.1,cursor:1,f:u=>({a:u>0?1:0,y:u<.05?3:0})},
 falla:{n:'Falla',u:'palabra',paso:.14,dur:.35,f:(u,p)=>({falla:u<.3?1-u/.3:0,a:u>.02?1:0,s:1+.1*(1-eo(u/.2))})},
 ola:{n:'Ola',u:'letra',paso:.04,dur:.5,sigue:1,f:(u,p,q)=>{const e=eo(u/.5);return{y:q.S*(.7*(1-e)+.085*Math.sin(q.t*4.2-p.i*.55)*e),r:.05*Math.cos(q.t*4.2-p.i*.55)*e,a:cl(u/.15)}}},
 estira:{n:'Estira',u:'letra',paso:.05,dur:.55,f:(u,p,q)=>{const e=bk(u/.45,1.1),k=mz(3.2,1,e);return{sy:k,sx:mz(.6,1,e),y:-(k-1)*q.cap/2,a:cl(u/.08)}}},
 voltea:{n:'Voltea',u:'letra',paso:.045,dur:.5,f:(u,p)=>{const e=bk(u/.45,1.4);return{sy:Math.max(.02,Math.sin(cl(e,0,1.3)*1.571)),y:0,a:cl(u/.05),luz:cl(u/.4)}}},
 tablero:{n:'Tablero',u:'letra',paso:.05,dur:.5,f:(u,p)=>({t:u<.45&&/[\wáéíóúñ]/i.test(p.t)?ABC[(Math.floor(u*24)+p.i*7)%ABC.length]:null,a:u>0?1:0})},
 enfoca:{n:'Enfoca',u:'palabra',paso:.13,dur:.65,f:(u,p,q)=>{const e=eo(u/.6);return{b:q.S*.16*(1-e),s:1.18-.18*e,a:cl(u/.3)}}},
 eco:{n:'Llega con eco',u:'palabra',paso:.15,dur:.6,estela:5,f:(u,p,q)=>({y:(1-eo(u/.55))*q.S*2.4,a:cl(u/.1)})},
 atraviesa:{n:'Atraviesa',u:'bloque',paso:0,dur:.7,f:(u,p,q)=>{const e=eo(u/.65);return{s:1+(1-e)*7,b:q.S*.10*(1-e),a:cl(u/.25)}}},
 latigo:{n:'Látigo',u:'linea',paso:.11,dur:.5,f:(u,p,q)=>{const e=eo(u/.42),d=(p.li%2?1:-1);return{x:d*(1-e)*q.W*1.15,mx:d*(1-e)*q.W*.28,sk:-d*.28*(1-e),a:cl(u/.04)}}},
 arma:{n:'Se arma',u:'letra',paso:.014,dur:.75,f:(u,p,q)=>{const e=eo(u/.7);return{x:p.r[0]*q.W*1.5*(1-e),y:p.r[1]*q.H*1.1*(1-e),r:p.r[2]*7*(1-e),s:mz(.4,1,e),a:cl(u/.12)}}},
 pincel:{n:'Pincelada',u:'linea',paso:.24,dur:.55,f:u=>({barrido:io(u/.5),a:u>0?1:0})},
 cortina:{n:'Cortina',u:'linea',paso:.13,dur:.7,f:u=>({cortina:cl(u/.68),a:u>0?1:0})},
 marcador:{n:'Karaoke',u:'palabra',paso:.24,dur:.25,ini:-.01,f:(u,p,q)=>({a:mz(.2,1,cl(u/.09)),s:1+.09*Math.exp(-7*Math.max(0,u))*(u>0),todas:1})},
 repite:{n:'Se repite',u:'bloque',paso:0,dur:.9,copias:1,f:(u,p,q)=>({a:cl(u/.08),cop:[-4,-3,-2,-1,1,2,3,4].map(k=>({y:k*(q.hh+q.S*.12)*eo((u-.05*Math.abs(k))/.5),a:u>.05*Math.abs(k)?mz(.55,.13,io((u-.5)/.5)):0}))})},
 rueda:{n:'Ruleta',u:'bloque',paso:0,dur:1.15,copias:1,f:(u,p,q)=>{const h=q.hh+q.S*.16,o=(1-eo(u/1.05))*h*7,m=((o%h)+h)%h,l=cl((o/h));return{y:m-(m>h/2?h:0),a:1,cop:[-4,-3,-2,-1,1,2,3,4].map(k=>({y:k*h,a:mz(.16/Math.abs(k),.5/Math.abs(k),cl(l))}))}}},
 circulo:{n:'Aro que gira',u:'bloque',paso:0,dur:.6,sigue:1,aro:1,f:u=>({s:Math.max(.01,el(u/.6)),a:cl(u/.05)})},
 pendulo:{n:'Péndulo',u:'linea',paso:.12,dur:.9,sigue:1,f:(u,p,q)=>({r:.55*Math.exp(-2.1*u)*Math.cos(u*7.5)*(p.li%2?-1:1)+.018*Math.sin(q.t*1.8+p.li),pv:-q.lh*.9,a:cl(u/.08)})},
 latido:{n:'Latido',u:'bloque',paso:0,dur:.4,sigue:1,f:(u,p,q)=>{const t=q.t%1,g=Math.exp(-14*Math.max(0,t-.1))*(t>.1)+.6*Math.exp(-14*Math.max(0,t-.32))*(t>.32);return{s:Math.max(.01,bk(u/.35))*(1+.075*g),a:cl(u/.08)}}},
 gelatina:{n:'Gelatina',u:'palabra',paso:.13,dur:.8,f:(u,p)=>{const k=Math.exp(-4.2*u)*Math.sin(u*19);return{sx:1+.42*k,sy:1-.38*k,s:cl(u/.09),a:cl(u/.04)}}},
 respira:{n:'Se abre',u:'letra',paso:0,dur:1.1,f:(u,p,q)=>{const e=eo(u/1.05);return{x:(q.W/2-p.cx)*.62*(1-e),a:io(u/.5),b:q.S*.05*(1-e)}}},
 sello:{n:'Sello',u:'bloque',paso:0,dur:.5,f:(u,p,q)=>{const e=eo(u/.16),d=Math.exp(-9*Math.max(0,u-.14))*(u>.14);return{s:mz(3.2,1,e),r:-.09+.25*(1-e),x:q.S*.10*d*Math.sin(u*90),y:q.S*.07*d*Math.cos(u*77),a:cl(u/.08)}}},
 domino:{n:'Dominó',u:'letra',paso:.05,dur:.6,f:(u,p,q)=>{const e=bk(u/.5,2);return{r:-1.75*(1-e),pvy:q.cap/2,pvx:-p.wL/2,a:cl(u/.06)}}},
 escalera:{n:'Arriba y abajo',u:'letra',paso:.035,dur:.55,clip:1,f:(u,p,q)=>({y:(p.i%2?1:-1)*(1-eo(u/.5))*q.lh*1.1,a:u>0?1:0})},
 espiral:{n:'Espiral',u:'letra',paso:.03,dur:.85,f:(u,p,q)=>{const e=eo(u/.8),R=q.W*.7*(1-e),a=5*(1-e)+p.i;return{x:R*Math.cos(a),y:R*Math.sin(a),r:4*(1-e),s:mz(.2,1,e),a:cl(u/.1)}}},
 cuenta:{n:'Cuenta',u:'palabra',paso:.12,dur:1.2,f:(u,p)=>{const m=p.t.match(/\d[\d,.]*/);if(!m)return{y:0,s:.8+.2*bk(u/.3),a:cl(u/.1)};const v=+m[0].replace(/,/g,''),k=Math.round(v*eo(u/1.1));return{t:p.t.replace(m[0],u>1.1?m[0]:k.toLocaleString('es-MX')),s:1+.12*Math.exp(-9*Math.max(0,u-1.1))*(u>1.1),a:cl(u/.05)}}},
 acerca:{n:'Se acerca',u:'bloque',paso:0,dur:.6,sigue:1,f:(u,p,q)=>({s:.94+.10*cl(q.t/4),a:io(u/.5)})},
 rebanada:{n:'Rebanadas',u:'linea',paso:.12,dur:.6,f:(u,p,q)=>({reb:(1-eo(u/.55))*q.W*.9,a:u>0?1:0})},
 sacude:{n:'Tiembla',u:'bloque',paso:0,dur:.3,sigue:1,f:(u,p,q)=>{const t=q.t%1.1,k=Math.exp(-6*t);return{s:Math.max(.01,bk(u/.25))*(1+.05*k),x:q.S*.05*k*Math.sin(t*95),y:q.S*.04*k*Math.cos(t*83),a:cl(u/.05)}}},
};
function borrosa(c,img,dx,dy,w,h,b){// desenfoque que sirve en todos los telefonos
 const k=1/(1+b*.42),t=borrosa.t||(borrosa.t=lienzo(8,8)),a=Math.max(2,Math.ceil(img.width*k)),e=Math.max(2,Math.ceil(img.height*k));if(t.width<a||t.height<e){t.width=Math.max(t.width,a);t.height=Math.max(t.height,e)}
 const d=t.getContext('2d');d.clearRect(0,0,t.width,t.height);d.drawImage(img,0,0,a,e);const g=c.globalAlpha,o=b*.45;for(const[x,y]of[[-o,-o],[o,-o],[-o,o],[o,o]]){c.globalAlpha=g*.36;c.drawImage(t,0,0,a,e,dx+x,dy+y,w,h)}c.globalAlpha=g}
const tinte=(s,col)=>{const k='_'+col;if(!s[k]){const c=lienzo(s.b.width,s.b.height),d=c.getContext('2d');d.drawImage(s.b,0,0);d.globalCompositeOperation='source-in';d.fillStyle=col;d.fillRect(0,0,c.width,c.height);s[k]=c}return s[k]};
function texto(c,R,t){
 const{A,P,M,W,H,E}=R,Q={S:A.S,W,H,cap:A.cap,lh:A.lh,hh:A.hh,t},ini=M.ini||0;c.save();
 if(M.aro)aro(c,R,t);
 const V=P.map(p=>{const u=t-p.i*R.paso-ini;if(u<=0&&M!==MOVS.marcador)return null;const m=M.f(u,p,Q);if((m.a===undefined?1:m.a)<=.004)return null;return[p,m,u]});
 const grupo=(p,m)=>{// giro y escala alrededor de la pieza, del renglon o de todo
  let gx=p.cx,gy=p.cy;if(M.u==='linea'){gx=W/2;if(E.alin==='izq')gx=A.G[p.li].x+A.G[p.li].w/2;gy=A.G[p.li].base-A.cap/2}else if(M.u==='bloque'){gx=E.alin==='izq'?A.G[0].x+A.ww/2:W/2;gy=A.cy}else if(M.u==='palabra'&&p.t.length===1){const w=A.U[p.wg];gx=w.x+w.w/2}
  c.translate(gx+(m.x||0)+(m.pvx||0),gy+(m.y||0)+(m.pv||0)+(m.pvy||0));if(m.r)c.rotate(m.r);if(m.sk)c.transform(1,0,m.sk,1,0,0);c.scale((m.s===undefined?1:m.s)*(m.sx||1),(m.s===undefined?1:m.s)*(m.sy||1));c.translate(p.cx-gx-(m.pvx||0),p.cy-gy-(m.pv||0)-(m.pvy||0))};
 const recorta=p=>{const g=A.G[p.li];c.beginPath();c.rect(-W,g.top-A.S*.08,3*W,g.bot-g.top+A.S*.16);c.clip()};
 const cop=(M.copias&&V.find(Boolean))?V.find(Boolean)[1].cop:[];
 const una=(p,m,u,capa,dy,al)=>{const s=m.t?R.pieza(m.t,p.f,p.e):p.s,im=capa?s.b:s.a;if(!capa&&im.vacia)return;const g=(m.a===undefined?1:m.a)*al;if(g<=.004)return;c.save();if(M.clip)recorta(p);if(dy)c.translate(0,dy);
  if(m.barrido!==undefined&&m.barrido<1){const l=A.G[p.li],x=l.x-A.S*.4+(l.w+A.S*.9)*m.barrido,r=azar(p.li+5);c.beginPath();c.moveTo(-W,l.top-A.S);for(let i=0;i<=9;i++)c.lineTo(x+(r()-.5)*A.S*.34,l.top-A.S*.3+(l.bot-l.top+A.S*.6)*i/9);c.lineTo(-W,l.bot+A.S);c.closePath();c.clip()}
  if(m.cortina!==undefined){const l=A.G[p.li],k=m.cortina;if(k<.45){c.restore();return}const x=io((k-.45)/.55);if(x<1){c.beginPath();c.rect(l.x-A.S*.2,l.top-A.S,(l.w+A.S*.4)*x,l.bot-l.top+2*A.S);c.clip()}}
  grupo(p,m);c.globalAlpha=g;let dx=-(m.t?mide(m.t,p.f,A.S):s.w)/2-s.ox,yy=p.base-p.cy-s.oy;
  if(M===MOVS.cuenta)dx=-p.wL/2-s.ox;
  if(m.reb){const n=7,h=im.height/n;for(let i=0;i<n;i++)c.drawImage(im,0,i*h,im.width,h+1,dx+m.reb*(i%2?1:-1)*(1+.3*(i%3)),yy+i*h,im.width,h+1)}
  else if(m.falla&&capa){const r=azar(Math.floor(u*40)+p.i*9),d=A.S*.16*m.falla,n=6,h=im.height/n;c.globalAlpha=g*.75;c.drawImage(tinte(s,'#00e5ff'),dx-d,yy);c.drawImage(tinte(s,'#ff2e63'),dx+d,yy);c.globalAlpha=g;for(let i=0;i<n;i++)c.drawImage(im,0,i*h,im.width,h,dx+(r()-.5)*A.S*.7*m.falla,yy+i*h,im.width,h)}
  else if(m.b>1.2)borrosa(c,im,dx,yy,im.width,im.height,m.b);
  else if(m.mx&&Math.abs(m.mx)>3){for(let i=5;i>=0;i--){c.globalAlpha=g*(i?.16:.9);c.drawImage(im,dx+m.mx*i/5,yy)}}
  else c.drawImage(im,dx,yy);
  if(m.luz!==undefined&&m.luz<1&&capa){c.globalAlpha=g*.5*(1-m.luz);c.drawImage(tinte(s,'#000000'),dx,yy)}
  c.restore()};
 for(const k of cop)for(const capa of[0,1])V.forEach(v=>v&&una(v[0],{...v[1],s:1},v[2],capa,k.y,k.a));
 if(M.estela)for(let j=M.estela;j>0;j--)V.forEach(v=>{if(!v)return;const u=v[2]-j*.035;if(u<=0||v[2]>M.dur+.25)return;una(v[0],M.f(u,v[0],Q),u,1,0,.13)});
 if(A.ef.caja)cajas(c,R,V,grupo,recorta);
 for(const capa of[0,1])V.forEach(v=>v&&una(v[0],v[1],v[2],capa,0,1));
 if(M===MOVS.cortina)A.G.forEach((l,i)=>{const k=(t-i*R.paso)/.68;if(k<=0||k>=1)return;c.fillStyle=E.color[2];const a=io(k/.45),b=io((k-.45)/.55),x=l.x-A.S*.2,w=l.w+A.S*.4;c.fillRect(x+w*b,l.top-A.S*.04,w*(a-b),l.bot-l.top+A.S*.04)});
 if(M.cursor&&(t<R.ent+1.4)&&(t%.7<.42||t<R.ent)){const n=cl(Math.ceil(t/R.paso)-1,0,P.length-1),p=P[n];c.fillStyle=E.color[2];c.fillRect(p.x+p.wL+A.S*.05,p.base-A.cap*1.05,A.S*.07,A.cap*1.15)}
 c.restore()}
function cajas(c,R,V,grupo){const{A,P,E}=R,z=A.S,tipo=A.ef.caja,hecho=new Set;
 V.forEach(v=>{if(!v)return;const[p,m,u]=v,pap=tipo==='papel';if(tipo==='marca'&&!p.e)return;const k=pap?p.gi:p.wg;if(hecho.has(k))return;hecho.add(k);const w=pap?{x:p.cx-p.wL/2,w:p.wL}:A.U[p.wg];c.save();if(R.M.clip){const g=A.G[p.li];c.beginPath();c.rect(-R.W,g.top-z*.3,3*R.W,g.bot-g.top+z*.6);c.clip()}
  const q={...p,cx:w.x+w.w/2};if(m.barrido===undefined&&m.cortina===undefined)grupo(q,m);else c.translate(q.cx,p.cy);c.globalAlpha=(m.a===undefined?1:m.a);const e=eo(u/.28),h=A.cap*(tipo==='marca'?1.32:1.62),W2=w.w+z*(pap?.06:tipo==='marca'?.16:.34);
  if(pap){const r=azar(p.gi+3),col=['#f7f2e6','#ffd23f','#c8202f','#e9e2d0','#ffffff'][p.gi%5];c.rotate((r()-.5)*.16);c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=z*.06;c.shadowOffsetY=z*.03;c.fillStyle=col;c.beginPath();const n=5;for(const[x0,y0,x1,y1]of[[-W2/2,-h/2,W2/2,-h/2],[W2/2,-h/2,W2/2,h/2],[W2/2,h/2,-W2/2,h/2],[-W2/2,h/2,-W2/2,-h/2]])for(let i=0;i<n;i++)c.lineTo(mz(x0,x1,i/n)+(r()-.5)*z*.045,mz(y0,y1,i/n)+(r()-.5)*z*.045);c.closePath();c.fill()}
  else{c.fillStyle=R.K(p.e).cj;if(tipo==='marca'){c.beginPath();c.moveTo(-W2/2-z*.03,-h/2+z*.05);c.lineTo(-W2/2+W2*e+z*.02,-h/2);c.lineTo(-W2/2+W2*e-z*.01,h/2-z*.03);c.lineTo(-W2/2,h/2+z*.03);c.closePath();c.fill()}else{c.beginPath();if(c.roundRect)c.roundRect(-W2/2,-h/2,W2,h,z*.16);else c.rect(-W2/2,-h/2,W2,h);c.fill()}}
  c.restore()})}
function aro(c,R,t){const{A,W,E}=R,f=E.letra,z=A.S*.0+W*.062,s=(palabras(E.texto,1).flat().map(w=>w.t).join(' ')+' · '),Rr=Math.min(W*.44,Math.max(A.ww,A.hh)*.5+W*.12);c.save();c.translate(W/2,A.cy);c.rotate(t*.5);c.font=fam(f,z);c.fillStyle=E.color[2];c.globalAlpha=cl(t/.3);const a0=2*Math.PI*Rr,un=c.measureText(s).width,n=Math.max(1,Math.round(a0/un)),k=a0/(n*un);let g=0;for(let j=0;j<n;j++)for(const ch of s){const w=c.measureText(ch).width*k;c.save();c.rotate((g+w/2)/Rr);c.translate(0,-Rr);c.fillText(ch,-w/2,0);c.restore();g+=w}c.restore()}
/* ---------------------------------------------------------------- fondos */
const osc=(c,u)=>mezclaHex(c,'#000000',u),cla=(c,u)=>mezclaHex(c,'#ffffff',u),tono=(c,u)=>lum(c)<.32?cla(c,u):osc(c,u*.7);
let gr;const grano=(c,W,H,a)=>{if(!gr){gr=lienzo(256,256);const d=gr.getContext('2d'),i=d.createImageData(256,256),r=azar(9);for(let k=0;k<i.data.length;k+=4){const v=r()*255;i.data[k]=i.data[k+1]=i.data[k+2]=v;i.data[k+3]=255}d.putImageData(i,0,0)}c.save();c.globalAlpha=a*cl(W/900,.3,1);c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(gr,'repeat');c.fillRect(0,0,W,H);c.restore()};
const llena=(c,I,W,H,z=1,dx=0,dy=0)=>{const k=Math.max(W/I.width,H/I.height)*z,w=I.width*k,h=I.height*k;c.drawImage(I,(W-w)/2+dx,(H-h)/2+dy,w,h)};
const estrella=(c,x,y,R,r,n=4,a=0)=>{c.beginPath();for(let i=0;i<2*n;i++){const q=i%2?r:R,b=a+i*Math.PI/n-Math.PI/2;c.lineTo(x+q*Math.cos(b),y+q*Math.sin(b))}c.closePath();c.fill()};
const FONDOS={
 liso:{n:'Liso',f(c,W,H,k){c.fillStyle=k[0];c.fillRect(0,0,W,H)}},
 luz:{n:'Con luz',f(c,W,H,k,t){const g=c.createRadialGradient(W*(.5+.08*Math.sin(t*.5)),H*.4,W*.05,W/2,H*.45,H*.75);g.addColorStop(0,tono(k[0],lum(k[0])<.05?.13:.09));g.addColorStop(1,osc(k[0],lum(k[0])<.3?.42:.12));c.fillStyle=g;c.fillRect(0,0,W,H);grano(c,W,H,.10)}},
 degradado:{n:'Degradado',f(c,W,H,k,t){const a=t*.12,g=c.createLinearGradient(W/2-W*Math.sin(a)*.6,0,W/2+W*Math.sin(a)*.6,H);g.addColorStop(0,k[0]);g.addColorStop(1,mezclaHex(k[0],k[2],.55));c.fillStyle=g;c.fillRect(0,0,W,H);grano(c,W,H,.12)}},
 rayos:{n:'Rayos',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);c.fillStyle=tono(k[0],.16);const n=16,R=Math.hypot(W,H);c.save();c.translate(W/2,H*.5);c.rotate(t*.12);for(let i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*2*Math.PI/n,(i+.5)*2*Math.PI/n);c.closePath();c.fill()}c.restore();grano(c,W,H,.07)}},
 puntos:{n:'Trama',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);c.fillStyle=tono(k[0],.2);const p=W/24;for(let j=0;j<H/p/.87+1;j++)for(let i=0;i<26;i++){const x=(i+(j%2)*.5)*p,y=j*p*.87,d=Math.abs(y/H-.5)*2,r=p*.46*cl(d*1.15-.18+.08*Math.sin(t*1.4+i*.3));if(r>.6){c.beginPath();c.arc(x,y,r,0,7);c.fill()}}}},
 cuadricula:{n:'Cuadrícula',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);c.strokeStyle=tono(k[0],.14);c.lineWidth=Math.max(1,W/500);const p=W/12,o=(t*p*.25)%p;c.beginPath();for(let x=o-p;x<W+p;x+=p){c.moveTo(x,0);c.lineTo(x,H)}for(let y=o-p;y<H+p;y+=p){c.moveTo(0,y);c.lineTo(W,y)}c.stroke()}},
 ajedrez:{n:'Ajedrez',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);c.fillStyle=k[2];const p=W/10,o=(t*p*.6)%(2*p);for(const y0 of[0,H-3*p])for(let j=0;j<3;j++)for(let i=-2;i<12;i++)if((i+j)%2===0)c.fillRect(i*p+o*(y0?1:-1)+(y0?0:2*p)-p*0,y0+j*p,p+.5,p+.5)}},
 ondas:{n:'Ondas retro',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);const C=[k[2],mezclaHex(k[2],k[0],.4),mezclaHex(k[2],k[0],.7)],e=W*.075;c.lineWidth=e;c.lineJoin='round';for(const s of[-1,1])C.forEach((q,i)=>{c.strokeStyle=q;c.beginPath();for(let x=-e;x<=W+e;x+=W/40){const y=(s<0?H*.055+i*e:H*.945-i*e)+Math.sin(x/W*7+t*.9*s+ (s>0?2:0))*W*.055;x===-e?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()});grano(c,W,H,.10)}},
 rayas:{n:'Rayas',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);c.fillStyle=tono(k[0],.1);const p=W/8,o=(t*p*.4)%(2*p);c.save();c.transform(1,0,-.5,1,0,0);for(let x=-2*p+o;x<W+H*.5+2*p;x+=2*p)c.fillRect(x,0,p,H);c.restore()}},
 papel:{n:'Papel',f(c,W,H,k){c.fillStyle=k[0];c.fillRect(0,0,W,H);const r=azar(4);c.save();c.globalAlpha=.05;for(let i=0;i<9;i++){const x=r()*W,y=r()*H,g=c.createLinearGradient(x,y,x+W*.18*(r()-.3),y+H*.12);g.addColorStop(0,'#000');g.addColorStop(.5,'#fff');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}c.restore();grano(c,W,H,.22)}},
 barda:{n:'Barda pintada',f(c,W,H,k){c.fillStyle='#f4efe2';c.fillRect(0,0,W,H);c.strokeStyle='rgba(120,100,70,.16)';c.lineWidth=W/300;const a=H/22,b=W/5;for(let j=0;j<23;j++){c.beginPath();c.moveTo(0,j*a);c.lineTo(W,j*a);for(let i=0;i<7;i++){const x=(i+(j%2)*.5)*b;c.moveTo(x,j*a);c.lineTo(x,(j+1)*a)}c.stroke()}c.save();c.globalAlpha=.94;c.fillStyle=k[0];c.fillRect(0,H*.13,W,H*.74);c.fillStyle=k[2];c.fillRect(0,H*.13,W,H*.016);c.fillRect(0,H*.854,W,H*.016);c.restore();grano(c,W,H,.24)}},
 pizarra:{n:'Pizarrón',f(c,W,H,k){c.fillStyle=k[0];c.fillRect(0,0,W,H);const r=azar(8);c.save();for(let i=0;i<26;i++){c.globalAlpha=.03;c.fillStyle='#fff';c.save();c.translate(r()*W,r()*H);c.rotate(r()*3);c.beginPath();c.ellipse(0,0,W*.3*r()+W*.1,W*.05,0,0,7);c.fill();c.restore()}c.restore();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=W/180;c.strokeRect(W*.045,W*.045,W*.91,H-W*.09);grano(c,W,H,.2)}},
 confeti:{n:'Confeti',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);const r=azar(21),C=[k[2],k[1],k[3]===k[0]?k[2]:k[3]];for(let i=0;i<46;i++){const x=r()*W,v=.06+r()*.12,y=((r()+t*v)%1.1-.05)*H,z=W*(.012+r()*.016),a=t*(r()-.5)*5+i;c.fillStyle=C[i%3];c.save();c.translate(x+Math.sin(t+i)*W*.02,y);c.rotate(a);if(i%3===0){c.beginPath();c.arc(0,0,z*.6,0,7);c.fill()}else if(i%3===1)c.fillRect(-z*.8,-z*.3,z*1.6,z*.6*Math.abs(Math.cos(a*2))+1);else estrella(c,0,0,z,z*.45,5);c.restore()}}},
 nieve:{n:'Nieve',f(c,W,H,k,t){FONDOS.luz.f(c,W,H,k,t);const r=azar(33);c.fillStyle='#fff';for(let i=0;i<60;i++){const v=.05+r()*.1,x=r()*W+Math.sin(t*.8+i)*W*.02,y=((r()+t*v)%1.06-.03)*H,z=W*(.003+r()*.008);c.globalAlpha=.35+.6*r();c.beginPath();c.arc(x,y,z,0,7);c.fill()}c.globalAlpha=1}},
 noche:{n:'Noche',f(c,W,H,k,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,osc(k[0],.5));g.addColorStop(1,k[0]);c.fillStyle=g;c.fillRect(0,0,W,H);const r=azar(5);c.fillStyle='#fff';for(let i=0;i<70;i++){const x=r()*W,y=r()*H,b=r();c.globalAlpha=.25+.6*Math.abs(Math.sin(t*(.6+b)+i));if(i%9===0)estrella(c,x,y,W*.02*b+W*.008,W*.003);else{c.beginPath();c.arc(x,y,W*.003*(.5+b),0,7);c.fill()}}c.globalAlpha=1}},
 reja:{n:'Reja neón',f(c,W,H,k,t){c.fillStyle=osc(k[0],.35);c.fillRect(0,0,W,H);const y0=H*.62,g=c.createLinearGradient(0,y0-H*.2,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,mezcla(k[2],k[0],.7));g.addColorStop(1,k[2]);c.strokeStyle=g;c.lineWidth=W/260;c.shadowColor=k[2];c.shadowBlur=W*.02;c.beginPath();for(let i=-9;i<=9;i++){c.moveTo(W/2+i*W*.045,y0);c.lineTo(W/2+i*W*.32,H)}for(let i=0;i<10;i++){const z=((i+t*1.1)%10)/10,y=y0+(H-y0)*Math.pow(z,2.3);c.moveTo(0,y);c.lineTo(W,y)}c.stroke();c.shadowBlur=0}},
 manchas:{n:'Manchas',f(c,W,H,k,t){c.fillStyle=k[0];c.fillRect(0,0,W,H);const r=azar(14),C=[mezclaHex(k[0],k[2],.55),mezclaHex(k[0],k[3],.4),tono(k[0],.18)];for(let i=0;i<5;i++){const x=(i%2?.95:.05)*W+(r()-.5)*W*.2,y=(i+.2)/4.4*H,R=W*(.2+.14*r());c.fillStyle=C[i%3];c.beginPath();for(let a=0;a<=6.3;a+=.12){const q=R*(1+.13*Math.sin(a*3+t*.8+i)+.08*Math.cos(a*5-t*.6));c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();c.fill()}}},
 foto:{n:'Tu foto',foto:1,f(c,W,H,k,t,I){if(!I){FONDOS.degradado.f(c,W,H,k,t);return}llena(c,I,W,H,1.04+.02*t,W*.01*Math.sin(t*.4));const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(.5,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,.68)');c.fillStyle=g;c.fillRect(0,0,W,H)}},
};
/* ---------------------------------------------------------------- adornos alrededor del texto */
const ADORNOS={
 nada:{n:'Nada',f(){}},
 destellos:{n:'Destellos',f(c,R,t){const{A,W,E}=R,r=azar(3);c.fillStyle=E.color[2];for(let i=0;i<7;i++){const a=i/7*6.28+.4,u=t-.35-i*.07;if(u<=0)continue;const x=W/2+Math.cos(a)*Math.min(W*.43,A.ww*.5+W*.05),y=A.cy+Math.sin(a)*(A.hh*.5+W*.07),z=W*(.022+.026*r())*(.8+.25*Math.sin(t*3+i*2))*Math.max(0,bk(u/.4,2));estrella(c,x,y,z,z*.22)}}},
 enfasis:{n:'Rayitas',f(c,R,t){const{A,W,E}=R,u=eo((t-.4)/.35);if(u<=0)return;c.strokeStyle=E.color[2];c.lineWidth=W*.012;c.lineCap='round';for(const s of[-1,1])for(let i=0;i<3;i++){const x=W/2+s*Math.min(W*.385,A.ww*.5+W*.01),y=A.cy-A.hh*.5-W*.035,a=-Math.PI/2+s*(.25+i*.42),d=W*.02,l=W*.06*u*(1+.12*Math.sin(t*5+i));c.beginPath();c.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d);c.lineTo(x+Math.cos(a)*(d+l),y+Math.sin(a)*(d+l));c.stroke()}}},
 subrayado:{n:'Subrayado',f(c,R,t){const{A,W,E}=R,u=eo((t-R.ent*.6-.1)/.45);if(u<=0)return;const l=A.G[A.G.length-1],x0=l.x,w=l.w*u,y=l.base+A.S*.2;c.strokeStyle=E.color[2];c.lineWidth=A.S*.075;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x0,y);c.bezierCurveTo(x0+w*.3,y-A.S*.09,x0+w*.7,y-A.S*.06,x0+w,y-A.S*.02);if(u>.7)c.bezierCurveTo(x0+w*.8,y+A.S*.03,x0+w*.5,y+A.S*.06,x0+w*mz(.9,.45,(u-.7)/.3),y+A.S*.1);c.stroke()}},
 picado:{n:'Papel picado',f(c,R,t){const{W,H,E}=R,C=[E.color[2],E.color[1],E.color[3]===E.color[0]?E.color[2]:E.color[3]],n=6,a=W/n,u=eo(t/.5);c.save();c.translate(0,-(1-u)*H*.2);c.strokeStyle=E.color[1];c.lineWidth=W/300;c.beginPath();c.moveTo(0,H*.045);c.quadraticCurveTo(W/2,H*.07,W,H*.045);c.stroke();for(let i=0;i<n;i++){const x=(i+.5)*a,y=H*.047+H*.012*Math.sin((i+.5)/n*Math.PI),w=a*.9,h=a*1.05;c.save();c.translate(x,y);c.transform(1,0,.09*Math.sin(t*2.2+i*.9),1,0,0);c.fillStyle=C[i%3];c.beginPath();c.rect(-w/2,0,w,h*.82);for(let j=0;j<5;j++)c.arc(-w/2+(j+.5)*w/5,h*.82,w/10,0,Math.PI);c.fill();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.restore();c.save();c.translate(x,y);c.transform(1,0,.09*Math.sin(t*2.2+i*.9),1,0,0);c.fillStyle=E.color[0];estrella(c,0,h*.42,w*.24,w*.1,8);for(const[q,z]of[[-.32,.14],[.32,.14],[-.32,.7],[.32,.7]]){c.beginPath();c.arc(q*w,z*h,w*.06,0,7);c.fill()}c.restore()}c.restore()}},
 marco:{n:'Marco',f(c,R,t){const{W,H,E}=R,u=eo(t/.6),m=W*.05,p=2*(W-2*m+H-2*m);c.strokeStyle=E.color[2];c.lineWidth=W*.012;c.setLineDash([p*u,p]);c.strokeRect(m,m,W-2*m,H-2*m);c.setLineDash([]);c.lineWidth=W*.004;c.globalAlpha=u;c.strokeRect(m+W*.018,m+W*.018,W-2*m-W*.036,H-2*m-W*.036);c.globalAlpha=1}},
 flecha:{n:'Flecha',f(c,R,t){const{A,W,E}=R,u=eo((t-.5)/.4);if(u<=0)return;const x=W/2,y=A.cy+A.hh/2+W*.08+W*.012*Math.sin(t*6),h=W*.13*u;c.strokeStyle=E.color[2];c.lineWidth=W*.02;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+W*.05,y+h*.5,x,y+h);c.moveTo(x-W*.04,y+h-W*.045);c.lineTo(x,y+h);c.lineTo(x+W*.05,y+h-W*.035);c.stroke()}},
 corazones:{n:'Corazones',f(c,R,t){const{W,H,E}=R,r=azar(17);c.fillStyle=E.color[2];for(let i=0;i<9;i++){const x=(i%2?.8+.16*r():.04+.16*r())*W,v=((r()+t*.16)%1),y=H*(1.02-v),z=W*(.02+.024*r());c.globalAlpha=cl((1-v)*3);c.beginPath();c.moveTo(x,y+z*.9);c.bezierCurveTo(x-z*1.7,y-z*.2,x-z*.8,y-z*1.3,x,y-z*.4);c.bezierCurveTo(x+z*.8,y-z*1.3,x+z*1.7,y-z*.2,x,y+z*.9);c.fill()}c.globalAlpha=1}},
};
/* ---------------------------------------------------------------- una escena completa */
function escena(c,R,t){const{W,H,E,foto}=R;c.save();(FONDOS[E.fondo]||FONDOS.liso).f(c,W,H,E.color,t,foto);
 if(E.efecto==='foto'&&foto){const q=R.tmp||(R.tmp=lienzo(W,H)),d=q.getContext('2d');d.clearRect(0,0,W,H);texto(d,R,t);d.save();d.globalCompositeOperation='source-atop';llena(d,foto,W,H,1.05+.03*t);d.restore();c.drawImage(q,0,0)}else texto(c,R,t);
 (ADORNOS[E.adorno]||ADORNOS.nada).f(c,R,t);c.restore()}
/* ---------------------------------------------------------------- transiciones: A termina, B empieza, x de 0 a 1 */
const tmp={};const T=(n,W,H)=>{const k=tmp[n]||(tmp[n]=lienzo(W,H));if(k.width!==W||k.height!==H){k.width=W;k.height=H}const d=k.getContext('2d');d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.globalAlpha=1;d.clearRect(0,0,W,H);return[k,d]};
const masc=(c,B,W,H,f)=>{const[k,d]=T('m',W,H);d.fillStyle='#fff';f(d);d.globalCompositeOperation='source-in';d.drawImage(B,0,0,W,H);c.drawImage(k,0,0)};
const zoom=(c,I,W,H,s,r=0,dx=0,dy=0)=>{c.save();c.translate(W/2+dx,H/2+dy);if(r)c.rotate(r);c.scale(s,s);c.drawImage(I,-W/2,-H/2,W,H);c.restore()};
let _ruido;const ruido=()=>{if(_ruido)return _ruido;const w=90,h=160,r=azar(77),n=(p,q)=>{const g=Array.from({length:(p+2)*(q+2)},r);return(x,y)=>{const a=x/w*p,b=y/h*q,i=a|0,j=b|0,u=io(a-i),v=io(b-j);return mz(mz(g[j*(p+2)+i],g[j*(p+2)+i+1],u),mz(g[(j+1)*(p+2)+i],g[(j+1)*(p+2)+i+1],u),v)}},a=n(4,7),b=n(9,16),c=n(22,39);const o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)o[y*w+x]=a(x,y)*.55+b(x,y)*.3+c(x,y)*.15;return _ruido={w,h,o}};
const umbral=(f)=>{const R=ruido(),k=umbral.c||(umbral.c=lienzo(R.w,R.h)),d=k.getContext('2d'),I=umbral.i||(umbral.i=d.createImageData(R.w,R.h));for(let y=0;y<R.h;y++)for(let x=0;x<R.w;x++){const i=y*R.w+x;I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=255;I.data[i*4+3]=cl(f(R.o[i],x/R.w,y/R.h))*255}d.putImageData(I,0,0);return k};
const TRANS={
 corte:{n:'Corte',d:.12,f(c,A,B,x,k,W,H){zoom(c,x>.5?B:A,W,H,x>.5?1+.05*(1-eo((x-.5)*2)):1)}},
 zoom:{n:'Zoom',d:.36,f(c,A,B,x,k,W,H){const e=io(x);zoom(c,A,W,H,1+1.6*e*e);c.globalAlpha=io((x-.3)/.4);zoom(c,B,W,H,1.5-.5*eo(x));c.globalAlpha=1}},
 latigo:{n:'Látigo',d:.34,f(c,A,B,x,k,W,H){const e=io(x),v=Math.sin(Math.PI*x)*W*.3;for(let i=6;i>=0;i--){c.globalAlpha=i?.3:1;const o=-e*W*1+v*i/6*.6;c.drawImage(A,o,0,W,H);c.drawImage(B,o+W,0,W,H)}c.globalAlpha=1}},
 empuja:{n:'Empuja',d:.4,f(c,A,B,x,k,W,H){const e=eo(x);c.drawImage(A,-W*e,0,W,H);c.drawImage(B,W*(1-e),0,W,H)}},
 feed:{n:'Desliza arriba',d:.42,f(c,A,B,x,k,W,H){const e=bk(x,1.1);c.fillStyle=k[0];c.fillRect(0,0,W,H);c.drawImage(A,0,-H*e,W,H);c.drawImage(B,0,H*(1-e),W,H)}},
 circulo:{n:'Círculo',d:.5,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const R=Math.hypot(W,H)/2*1.05,e=io(x);[[1.09,k[2]],[1.045,k[1]]].forEach(([m,q])=>{c.fillStyle=q;c.beginPath();c.arc(W/2,H/2,R*e*m+W*.05*Math.sin(Math.PI*x),0,7);c.fill()});masc(c,B,W,H,d=>{d.beginPath();d.arc(W/2,H/2,R*e,0,7);d.fill()})}},
 estrella:{n:'Estrella',d:.55,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const R=Math.hypot(W,H)*1.5*Math.pow(x,2.2);c.fillStyle=k[2];c.save();estrella(c,W/2,H/2,R*1.12,R*.5,5,x*1.2);c.restore();masc(c,B,W,H,d=>estrella(d,W/2,H/2,R,R*.44,5,x*1.2))}},
 barrido:{n:'Barrido de color',d:.55,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const p=(d,e)=>{const X=-W*.5+W*2*e;d.beginPath();d.moveTo(-W,0);d.lineTo(X+W*.3,0);d.lineTo(X-W*.3,H);d.lineTo(-W,H);d.closePath();d.fill()};c.fillStyle=k[2];p(c,io(x/.78));c.fillStyle=k[1];p(c,io((x-.1)/.78));masc(c,B,W,H,d=>p(d,io((x-.2)/.78)))}},
 persiana:{n:'Persiana',d:.5,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);masc(c,B,W,H,d=>{const n=9;for(let i=0;i<n;i++)d.fillRect(i*W/n,0,W/n*io((x-i*.055)/.55)+.6,H)})}},
 rebanadas:{n:'Rebanadas',d:.5,f(c,A,B,x,k,W,H){const n=5,w=W/n;for(let i=0;i<n;i++){const e=io((x-i*.05)/.8),s=i%2?1:-1;c.save();c.beginPath();c.rect(i*w,0,w+.6,H);c.clip();c.drawImage(A,0,s*H*e,W,H);c.drawImage(B,0,s*H*(e-1),W,H);c.restore()}}},
 cuadros:{n:'Cuadritos',d:.55,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);masc(c,B,W,H,d=>{const n=6,z=W/n,m=Math.ceil(H/z);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const e=bk((x*1.6-(i+j)/(n+m)*.6)/1,1.2),q=z*cl(e,0,1.01);if(e>0)d.fillRect((i+.5)*z-q/2,(j+.5)*z-q/2,q+.6,q+.6)}})}},
 papel:{n:'Papel rasgado',d:.55,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const r=azar(6),P=Array.from({length:41},()=>r()-.5),y=(H*1.14)*(1-io(x))-H*.07,b=(d,o)=>{d.beginPath();d.moveTo(0,H);P.forEach((p,i)=>d.lineTo(i/40*W,y+p*H*.026+o+Math.sin(i*.5)*H*.012));d.lineTo(W,H);d.closePath();d.fill()};c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=W*.05;c.fillStyle='#f6f3ec';b(c,-H*.012);c.restore();masc(c,B,W,H,d=>b(d,0))}},
 falla:{n:'Falla',d:.28,f(c,A,B,x,k,W,H){const I=x>.5?B:A,r=azar(Math.floor(x*14)+3),q=Math.sin(Math.PI*x);c.drawImage(I,0,0,W,H);for(let i=0;i<10;i++){const y=r()*H,h=H*(.01+.09*r()),d=(r()-.5)*W*.5*q;c.drawImage(I,0,y/H*I.height,I.width,h/H*I.height,d,y,W,h)}c.globalCompositeOperation='screen';c.globalAlpha=.4*q;c.fillStyle=r()>.5?'#00e5ff':'#ff2e63';c.fillRect(0,r()*H,W,H*.12);c.globalAlpha=1;c.globalCompositeOperation='source-over'}},
 destello:{n:'Destello',d:.36,f(c,A,B,x,k,W,H){zoom(c,x>.35?B:A,W,H,x>.35?1+.07*(1-eo((x-.35)/.65)):1+.08*x);c.globalAlpha=x<.35?io(x/.35):1-eo((x-.35)/.65);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1}},
 luz:{n:'Fuga de luz',d:.6,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);c.globalAlpha=io((x-.3)/.4);c.drawImage(B,0,0,W,H);c.globalAlpha=1;c.save();c.globalCompositeOperation='screen';const q=Math.sin(Math.PI*x);[['#ff7a1a',-.2,1],['#ffd36b',.1,.7],[k[2],-.5,1.1]].forEach(([w,o,R],i)=>{const X=W*(o+1.5*x),g=c.createRadialGradient(X,H*(.3+.2*i),0,X,H*(.3+.2*i),W*R);const h=hx(w);g.addColorStop(0,rgb(h,.95*q));g.addColorStop(1,rgb(h,0));c.fillStyle=g;c.fillRect(0,0,W,H)});c.restore()}},
 desenfoque:{n:'Desenfoque',d:.42,f(c,A,B,x,k,W,H){const q=Math.sin(Math.PI*x)*W*.05;const b=(I,a)=>{if(a<=0)return;c.globalAlpha=a;if(q>1.5){const[t,d]=T('b',Math.max(8,W/(1+q*.5)),Math.max(8,H/(1+q*.5)));d.drawImage(I,0,0,t.width,t.height);c.imageSmoothingQuality='high';c.drawImage(t,0,0,W,H)}else c.drawImage(I,0,0,W,H);c.globalAlpha=1};b(A,1);b(B,io((x-.25)/.5))}},
 giro:{n:'Giro',d:.42,f(c,A,B,x,k,W,H){c.fillStyle=k[0];c.fillRect(0,0,W,H);const e=io(x);if(x<.5)for(let i=3;i>=0;i--){c.globalAlpha=i?.3:1;zoom(c,A,W,H,1+1.8*e,(e+i*.03*x)*2.4)}else for(let i=3;i>=0;i--){c.globalAlpha=i?.3:1;zoom(c,B,W,H,1+1.8*(1-e),-(1-e+i*.03*(1-x))*2.4)}c.globalAlpha=1}},
 cubo:{n:'Cubo',d:.55,f(c,A,B,x,k,W,H){c.fillStyle='#0a0a0d';c.fillRect(0,0,W,H);const a=io(x)*Math.PI/2,D=2.6,n=48,cara=(I,g)=>{// cada cara se pinta en tiras con perspectiva
   const P=s=>{const X=s*.5,Z=.5,q=X*Math.cos(g)+Z*Math.sin(g),z=-X*Math.sin(g)+Z*Math.cos(g),p=D/(D+.5-z);return[W/2+q*W*p,p]};for(let i=0;i<n;i++){const[x0,p0]=P(i/n*2-1),[x1,p1]=P((i+1)/n*2-1);if(x1<=x0)continue;const h=H*(p0+p1)/2;c.drawImage(I,i/n*I.width,0,I.width/n,I.height,x0,(H-h)/2,x1-x0+.7,h)}const[l]=P(-1),[r]=P(1);if(r>l){c.fillStyle=`rgba(0,0,0,${.55*Math.abs(Math.sin(g))})`;c.fillRect(l,0,r-l+1,H)}};cara(A,-a);cara(B,Math.PI/2-a)}},
 puertas:{n:'Puertas',d:.5,f(c,A,B,x,k,W,H){const e=io(x);zoom(c,B,W,H,1.18-.18*e);const o=W/2*e;c.drawImage(A,0,0,A.width/2,A.height,-o,0,W/2,H);c.drawImage(A,A.width/2,0,A.width/2,A.height,W/2+o,0,W/2,H);if(e<1){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(W/2-o-W*.012,0,W*.012,H);c.fillRect(W/2+o,0,W*.012,H)}}},
 tinta:{n:'Tinta',d:.7,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const m=o=>umbral((r,u,v)=>{const d=Math.hypot(u-.5,(v-.5)*1.5);return(x*1.75+o-d*.9-r*.85)*14});const[t,d]=T('m',W,H);d.imageSmoothingQuality='high';d.drawImage(m(.06),0,0,W,H);d.globalCompositeOperation='source-in';d.fillStyle=k[2];d.fillRect(0,0,W,H);c.drawImage(t,0,0);masc(c,B,W,H,d=>{d.drawImage(m(0),0,0,W,H)})}},
 brocha:{n:'Brochazos',d:.65,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const g=(d,x)=>{const n=5,h=H/n,r=azar(12);for(let i=0;i<n;i++){const e=io((x-i*.12)/.48);if(e<=0)continue;const s=i%2,L=W*1.25*e;for(let j=0;j<9;j++){const l=L*(1-.14*r()),y=i*h+j*h/9-1;d.fillRect(s?W-l+W*.08:-W*.08,y,l,h/9+2)}}};c.fillStyle=k[2];g(c,x*1.1+.05);masc(c,B,W,H,d=>g(d,x*1.04))}},
 tarjeta:{n:'Tarjeta',d:.6,f(c,A,B,x,k,W,H){c.fillStyle=k[2];c.fillRect(0,0,W,H);const e=eo((x-.25)/.75);zoom(c,B,W,H,.7+.3*e,0,0,(1-e)*H*1.05);const a=io(x/.35),v=io((x-.3)/.55);if(v<1){c.save();c.translate(W/2-v*W*1.3,H/2-v*H*.25);c.rotate(-.12*a-v*.7);c.scale(1-.38*a,1-.38*a);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=W*.06*a;c.beginPath();if(c.roundRect)c.roundRect(-W/2,-H/2,W,H,W*.06*a);else c.rect(-W/2,-H/2,W,H);c.fillStyle='#000';c.fill();c.shadowBlur=0;c.clip();c.drawImage(A,-W/2,-H/2,W,H);c.restore()}}},
 pixel:{n:'Pixeles',d:.5,f(c,A,B,x,k,W,H){const q=Math.max(1,Math.round(Math.sin(Math.PI*x)*W*.09)),I=x>.5?B:A;if(q<=2){c.drawImage(I,0,0,W,H);return}const[t,d]=T('p',Math.ceil(W/q),Math.ceil(H/q));d.drawImage(I,0,0,t.width,t.height);c.imageSmoothingEnabled=false;c.drawImage(t,0,0,t.width*q,t.height*q);c.imageSmoothingEnabled=true}},
 onda:{n:'Onda',d:.6,f(c,A,B,x,k,W,H){const n=80,h=H/n,q=Math.sin(Math.PI*x)*W*.16;for(let i=0;i<n;i++){const o=Math.sin(i*.28+x*9)*q;for(const[I,a]of[[A,1],[B,io((x-.25)/.5)]]){if(a<=0)continue;c.globalAlpha=a;const y=i/n*I.height;for(const s of[0,o>0?-W:W])c.drawImage(I,0,y,I.width,I.height/n,o+s,i*h,W+.5,h+1)}}c.globalAlpha=1}},
 reloj:{n:'Reloj',d:.6,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const p=(d,e)=>{d.beginPath();d.moveTo(W/2,H/2);d.arc(W/2,H/2,H,-Math.PI/2,-Math.PI/2+2*Math.PI*cl(e));d.closePath();d.fill()};c.fillStyle=k[2];p(c,io(x)+.035*Math.sin(Math.PI*x));masc(c,B,W,H,d=>p(d,io(x)))}},
 pliegue:{n:'Acordeón',d:.6,f(c,A,B,x,k,W,H){c.drawImage(B,0,0,W,H);const n=8,e=io(x),w=W*(1-e)/n;if(w<.5)return;for(let i=0;i<n;i++){const s=i%2;c.drawImage(A,i*A.width/n,0,A.width/n,A.height,i*w,0,w+.6,H);c.fillStyle=s?`rgba(0,0,0,${.45*cl(e*3)})`:`rgba(255,255,255,${.12*cl(e*3)})`;c.fillRect(i*w,0,w+.6,H)}}},
 corazon:{n:'Corazón',d:.6,f(c,A,B,x,k,W,H){c.drawImage(A,0,0,W,H);const z=Math.hypot(W,H)*1.15*Math.pow(x,2.1),g=(d,z)=>{const X=W/2,Y=H/2-z*.05;d.beginPath();d.moveTo(X,Y+z*.9);d.bezierCurveTo(X-z*1.7,Y-z*.2,X-z*.8,Y-z*1.3,X,Y-z*.4);d.bezierCurveTo(X+z*.8,Y-z*1.3,X+z*1.7,Y-z*.2,X,Y+z*.9);d.fill()};c.fillStyle=k[2];g(c,z*1.12);masc(c,B,W,H,d=>g(d,z))}},
};
return{paquete(o){Object.assign(datos,o)},EFECTOS,MOVS,FONDOS,ADORNOS,TRANS,carga,letra,arma,escena,lienzo,cl,io,eo,bk,contraste,opuesto,lum,mezclaHex,mide,UNIDA,pon(l,r){LETRAS=l;if(r)RUTA=r},get LETRAS(){return LETRAS}}
})();
