// Lee un pedido escrito como sea ("Tacos Beto, asada a $25, rojo con amarillo, que brinque")
// y lo convierte en los datos del anuncio. Trabaja con reglas: no manda nada a internet.
var PEDIDO=(()=>{
const COL={rojo:'#E3182D',roja:'#E3182D',amarillo:'#FFD21F',amarilla:'#FFD21F',azul:'#1557E0',celeste:'#6CC8FF',turquesa:'#12BFB5',verde:'#17944A',limon:'#D4FF3A',rosa:'#FF5FA8',fucsia:'#FF2E93',magenta:'#E0127C',morado:'#7A2BD6',morada:'#7A2BD6',lila:'#C9A6FF',naranja:'#FF7A1A',anaranjado:'#FF7A1A',cafe:'#6B3F22',beige:'#EAD9BD',crema:'#FFF3DC',negro:'#120E12',negra:'#120E12',blanco:'#FFFFFF',blanca:'#FFFFFF',gris:'#8B8F96',dorado:'#D9A62E',dorada:'#D9A62E',oro:'#D9A62E',plateado:'#C9CED6',plata:'#C9CED6',vino:'#7A1230',guinda:'#7A1230',coral:'#FF6F5E',menta:'#A8EBCB',marino:'#10264F'};
const TEMA=[[/mexican|patri[oa]|tricolor/,['verde','blanco','rojo']],[/navide|navidad/,['rojo','verde','blanco']],[/halloween|dia de muertos/,['naranja','negro','morado']],[/san valentin/,['rojo','rosa','blanco']]];
// giro: palabras, gancho, frase, botón, colores
const GIRO={
 comida:[/tac[oa]|taquer|comida|restauran|cocina ec|pizza|sushi|hamburg|burger|hot ?dog|marisc|carne|pollo|pan\b|panader|pastel|postre|cafe\b|cafeter|desayun|tamal|torta|elote|birria|nieve|helad|raspado|coco|jugo|dulce|galleta|antojit|loncher|menudo|burrit|aguachil/,'¿Ya comiste?','Se te va a antojar','Pide hoy',['#E3182D','#FFD21F','#FFF3DC']],
 belleza:[/bellez|estetica|barber|manicur|gelish|pestan|maquill|spa\b|salon de|cabello|corte|facial|perfum|depil/,'¿Y ese brillo?','Hoy te toca a ti','Aparta tu cita',['#FF5FA8','#120E12','#FFD3E7']],
 gym:[/gym|gimnas|entren|crossfit|fitness|box\b|pesas|yoga|zumba|suplement|proteina/,'¿Otra vez el lunes?','Mejor empieza hoy','Ven a entrenar',['#120E12','#D4FF3A','#FFFFFF']],
 evento:[/boda|xv|quince|bautiz|cumple|fiesta|evento|salon de eventos|baby shower|posada|graduac/,'¿Ya apartaste la fecha?','Va a haber fiesta','Confirma tu lugar',['#7A1230','#FFD3E7','#D9A62E']],
 servicios:[/servicio|repar|plomer|electric|mecanic|taller|limpieza|constru|instal|dentist|doctor|consult|abogad|contador|clase|curso|flete|mudanza|aire acond|refriger|carpinter|pintor|lavander|veterinari/,'¿Te urge?','Nosotros lo resolvemos','Llámanos hoy',['#1557E0','#FFD21F','#FFFFFF']],
 tienda:[/./,'¿Ya viste lo nuevo?','Lo vas a querer','Ven por el tuyo',['#D4FF3A','#FF2E93','#FFFFFF']]};
// Diseño de salida por giro: letra, la que resalta, estilo, fondo, adorno y de dónde salen los movimientos y los cambios
const LOOK={
 comida:{letra:'knewave',letra2:'lobster',estilo:'rotulo',fondo:'rayos',adorno:'enfasis',movs:['sello','cae','gelatina','rebote','golpe'],trs:['brocha','barrido','estrella','circulo']},
 belleza:{letra:'playfair',letra2:'playfair_i',estilo:'limpia',fondo:'luz',adorno:'nada',movs:['enfoca','respira','cortina','sube'],trs:['desenfoque','luz','tinta']},
 gym:{letra:'anton',letra2:'anton',estilo:'limpia',fondo:'puntos',adorno:'nada',movs:['golpe','latigo','sacude','estira'],trs:['destello','latigo','falla']},
 evento:{letra:'cinzel',letra2:'greatvibes',estilo:'limpia',fondo:'luz',adorno:'marco',movs:['enfoca','cortina','respira'],trs:['luz','corazon','desenfoque']},
 servicios:{letra:'archivo',letra2:'archivo',estilo:'sombra',fondo:'rayas',adorno:'nada',movs:['golpe','latigo','cae','voltea'],trs:['puertas','persiana','empuja']},
 tienda:{letra:'bricolage',letra2:'instrument_i',estilo:'limpia',fondo:'manchas',adorno:'nada',movs:['sube','latigo','acerca','golpe'],trs:['tarjeta','feed','barrido','empuja']}};
// Lo que piden con palabras. Cada regla cambia uno o varios detalles del diseño.
const PIDE=[
 [{letra:'tiltneon',letra2:'tiltneon',estilo:'neon',fondo:'reja'},/(?:letras?|luces|estilo|tipo) (?:de |en )?neon/,'Letra neón'],
 [{letra:'pirata',letra2:'pirata'},/gotic/,'Letra gótica'],
 [{letra:'rye',letra2:'alfa'},/vaquer|ranch[eo]r|viejo oeste/,'Letra vaquera'],
 [{letra:'creepster',letra2:'creepster'},/terror|halloween|de miedo/,'Letra de terror'],
 [{letra:'pressstart',letra2:'pressstart',mov:'maquina',fondo:'cuadricula'},/pixel|videojueg|gamer/,'Letra de videojuego'],
 [{letra:'elite',letra2:'elite',mov:'maquina',fondo:'papel'},/maquina de escribir/,'Máquina de escribir'],
 [{letra:'bangers',letra2:'luckiest'},/comic|caricatur/,'Letra de cómic'],
 [{letra:'fredoka',letra2:'chewy',mov:'rebote'},/infantil|para ninos|divertid|alegre|chistos/,'Letra divertida'],
 [{letra:'caprasimo',letra2:'shrikhand',fondo:'ondas'},/retro|vintage|setenter/,'Letra retro'],
 [{letra:'knewave',letra2:'lobster',estilo:'rotulo',fondo:'barda'},/rotulo|de barda|barda pintada/,'Rótulo de barda'],
 [{letra:'pacifico',letra2:'pacifico',mov:'pincel'},/cursiv|manuscrit|letra a mano|\bfirma\b/,'Letra cursiva'],
 [{letra:'playfair',letra2:'playfair_i',estilo:'limpia',mov:'enfoca'},/elegant|lujos|sofisticad|clasic|\bfin[oa]s?\b/,'Letra elegante'],
 [{letra:'anton',letra2:'anton'},/letras? (?:mas )?(?:grues|grand|fuerte)|grandot|impactant|poderos|agresiv/,'Letra gruesa'],
 [{estilo:'cromo'},/crom[oa]|metalic/,'Estilo cromo'],[{estilo:'oro'},/letras? (?:de |en )?(?:oro|dorad)/,'Estilo oro'],[{estilo:'bloque'},/\b3 ?d\b/,'Estilo 3D'],[{estilo:'sombra'},/con sombra/,'Con sombra'],[{estilo:'inflada'},/inflad|tipo globo/,'Letra inflada'],[{estilo:'recorte'},/recorte/,'Recorte de revista'],[{estilo:'calcomania'},/calcoman|sticker|pegatin/,'Calcomanía'],[{estilo:'gis',fondo:'pizarra'},/\bgis\b|pizarr/,'Pizarrón con gis'],[{estilo:'leds'},/\bleds?\b/,'Puntos LED'],
 [{mov:'rebote'},/brinc|rebot|\bbot[ea]n?\b/,'Que rebote'],[{mov:'voltea'},/voltee|\bgir[ea]n?\b|vuelta/,'Que gire'],[{mov:'estira'},/estir/,'Que se estire'],[{mov:'sacude'},/tiembl|vibr|sacud/,'Que tiemble'],[{mov:'cae'},/que (?:se )?caiga|cayendo/,'Que caiga'],[{mov:'ola'},/como ola|en ola/,'En ola'],[{mov:'latido'},/\blat(?:iendo|ido)|que lata/,'Con latido'],[{mov:'gelatina'},/como gelatina/,'Como gelatina'],[{mov:'espiral'},/espiral/,'En espiral'],[{mov:'enfoca'},/enfo[cq]/,'Que enfoque'],[{mov:'falla',tr:'falla'},/glitch|efecto falla/,'Con falla'],[{mov:'marcador'},/karaoke/,'Tipo karaoke'],[{mov:'maquina'},/teclea/,'Que se teclee'],
 [{tr:'papel'},/rasgad/,'Papel rasgado'],[{tr:'cubo'},/(?:en|cambio de|transicion de) cubo/,'Cambio en cubo'],[{tr:'zoom'},/\bzoom\b/,'Con zoom'],[{tr:'tinta'},/(?:cambio|transicion|corte) (?:de |con )?tinta/,'Cambio de tinta'],[{tr:'destello'},/destello|flash/,'Con destello'],
 [{fondo:'rayos'},/\brayos\b/,'Fondo de rayos'],[{fondo:'puntos'},/(?:fondo|con) (?:de )?puntos|bolitas/,'Fondo de puntos'],[{fondo:'ajedrez'},/ajedrez/,'Ajedrez'],[{fondo:'ondas'},/\bondas\b/,'Fondo de ondas'],[{fondo:'rayas'},/(?:fondo|con) (?:de )?rayas/,'Fondo de rayas'],[{fondo:'papel'},/fondo (?:de )?papel/,'Fondo de papel'],[{fondo:'noche'},/fondo (?:de )?(?:noche|estrell|cielo)/,'Fondo de noche'],[{fondo:'manchas'},/manchas/,'Fondo de manchas'],[{fondo:'liso'},/fondo (?:liso|simple|sencillo)/,'Fondo liso'],[{fondo:'degradado'},/degradad/,'Fondo degradado'],
 [{adorno:'picado'},/papel picado/,'Papel picado'],[{adorno:'marco'},/\bmarco\b/,'Con marco'],[{adorno:'flecha'},/flecha/,'Con flecha'],[{adorno:'subrayado'},/subray/,'Subrayado']];
const EFECTO=[['confeti',/confet[t]?i|papelit|fiesta/],['nieve',/con nieve\b(?! de)|nieve cay|copos|nevando|que nieve|efecto (de )?nieve|navide/],['corazones',/corazon|amor/],['estrellas',/estrell|brill[oi]|destell|magi/],['fuego',/fuego|lumbre|llama[s]\b|picos|flama|enchilos/],['burbujas',/burbuj|espuma|fresc/],['chispas',/chispa[s]/]];
const MUSICA=[['nada',/sin (musica|sonido)|en silencio/],['cumbia',/cumbia|tropical|bail|norten|sabros/],['suave',/suave|tranquil|relaj|calmad|romantic|elegante/],['fuerte',/electronic|techno|movid|energi|ritmo|perre|reggaeton/]];
const llano=s=>[...s].map(c=>c.length>1?c:c.normalize('NFD')[0]).join('').toLowerCase();
const mayus=s=>s.charAt(0).toUpperCase()+s.slice(1);
const limpia=s=>s.replace(/^[\s,.:;¡!"“”«»'()\-]+|[\s,.:;"“”«»'(\-]+$/g,'');
const PRECIO=/\$\s?(\d[\d,]*(?:\.\d{1,2})?)|\b(\d[\d,]*(?:\.\d{1,2})?)\s*(?:pesos|varos|mxn)\b|\b(?:a|en|por|cuestan?|valen?)\s+(?:solo\s+)?(\d{1,3}(?:,\d{3})+|\d{1,6})\b(?!\s*(?:%|x\d|am\b|pm\b|hrs|horas|:|de la|a \d|segundos|anos|dias))/;
const pesos=v=>{const n=parseFloat(v.replace(/,/g,''));return '$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0})};
const VERBO=/^(?:.*?\b(?:vend[eo]n?|vendemos|ofrec\w+|tenemos|tengo|hacemos|hago|agreg\w+|anad\w+|incluy\w+|mete(?:le)?|pon(?:le|gan|er)?|productos?|y tambien|tambien|ademas|promocion(?:ar|en)?|anunci(?:ar|en|a)|con|son|sub[ei]r?|baj[ae]r?|cambi[ae]r?|ahora)\b[:\s]*)/;
const ART=/^(?:y|e|o|mis|mi|unos|unas|un|una|los|las|el|la|de|a|que|cada|precios? de|precio)\s+/;
const base=()=>({nombre:'',giro:'tienda',prod:[],col:[],colN:[],letra:'',letra2:'',estilo:'',mov:'',tr:'',fondo:'',adorno:'',gancho:'',frase:'',boton:'',extra:[],tel:'',lugar:'',hora:'',efecto:'',musica:'fuerte',vel:1,propio:{}});

function producto(orig,ll){ // un pedazo con precio -> {n,p}
 const m=PRECIO.exec(ll);if(!m)return null;const p=pesos(m[1]||m[2]||m[3]);let a=orig.slice(0,m.index),la=ll.slice(0,m.index);
 const corta=re=>{const x=re.exec(la);if(x&&x[0].length<la.length){a=a.slice(x[0].length);la=la.slice(x[0].length);return true}};
 corta(VERBO);corta(VERBO);for(let k=0;k<4&&corta(ART);k++);
 a=a.replace(/\s+(?:a|en|por|de|desde|cuestan?|valen?|est[aá]n?|solo|sólo|es|:|=|-)\s*$/i,'').replace(/\s+(?:a|en|por|solo|sólo)\s*$/i,'');a=limpia(a);
 if(a.length<2){let d=orig.slice(m.index+m[0].length).replace(/^\s*(?:pesos|varos)?\s*(?:el|la|los|las|de|por|cada)?\s+/i,'');a=limpia(d)}
 a=a.split(/\s+/).slice(0,6).join(' ');return a.length>1?{n:mayus(a),p}:null}

function lee(texto,antes){
 const nuevo=!antes,s=antes?JSON.parse(JSON.stringify({...antes,prod:antes.prod.map(({n,p})=>({n,p}))})):base();if(antes){s.prod.forEach((q,k)=>q.foto=antes.prod[k].foto);s.foto=antes.foto}
 const notas=[];let T=texto.replace(/\s+/g,' ').trim(),L=llano(T);const come=(i,n)=>{T=T.slice(0,i)+'|'+' '.repeat(Math.max(0,n-1))+T.slice(i+n);L=L.slice(0,i)+'|'+' '.repeat(Math.max(0,n-1))+L.slice(i+n)};
 const todo=L;
 // lo que quiere quitar
 const q=/\b(?:quita(?:le|r|me)?|elimina|borra|sin)\s+(?:el |la |los |las |lo de )?([^,.;|]+?)(?=\s(?:y|pero)\s|[,.;|]|$)/g;let m;const quitar=[];while(m=q.exec(L))quitar.push([m.index,m[0].length,m[1].trim()]);
 quitar.forEach(([i,n,o])=>{let hizo='';if(/^precio/.test(o)){s.prod.forEach(x=>x.p='');hizo='precios'}else if(/^producto/.test(o)){s.prod=[];hizo='productos'}else if(/^(musica|sonido)/.test(o)){s.musica='nada';hizo='música'}else if(/^(efecto|confet|nieve|corazon|estrell|fuego|burbuj|chispa)/.test(o)){s.efecto='nada';hizo='efecto'}else if(/^fondo/.test(o)){s.fondo='liso';hizo='fondo'}else if(/^(adorno|marco|papel picado|flecha|subray|rayit|destell)/.test(o)){s.adorno='nada';hizo='adorno'}else if(/^(estilo|sombra)/.test(o)){s.estilo='limpia';hizo='estilo'}else if(/^(promo|oferta|texto)/.test(o)){s.extra=[];hizo='promo'}else if(/^(telefono|numero|whats)/.test(o)){s.tel='';hizo='teléfono'}else if(/^(horario)/.test(o)){s.hora='';hizo='horario'}else{const r=s.prod.findIndex(x=>llano(x.n).includes(o)||o.includes(llano(x.n)));if(r>=0){hizo=s.prod[r].n;s.prod.splice(r,1)}}
  if(/marca de agua/.test(o)){notas.push('La marca de agua no se quita aquí. Tu anuncio final va sin ella');come(i,n)}else if(hizo){notas.push('Quité: '+hizo);come(i,n)}});
 // teléfono, antes que los precios
 if(m=/(?:\+?52\s?)?\b\d{3}[\s-]?\d{3}[\s-]?\d{4}\b|\b\d{2}[\s-]\d{4}[\s-]\d{4}\b/.exec(L)){s.tel=T.substr(m.index,m[0].length).trim();const ini=/(?:mi |nuestro |el |al )?(?:telefono|tel|cel(?:ular)?|whats(?:app)?|numero|llam\w+|pedidos)[\s.:]*(?:es |al )?$/.exec(L.slice(0,m.index));const a=ini?ini.index:m.index;come(a,m.index+m[0].length-a);notas.push('Teléfono: '+s.tel)}
 // textos exactos
 const dig=/(?:que (?:diga|digan|ponga)|di(?:ce|ga)|escrib\w+|texto|frase|pon(?:le|gan)?)\s*:?\s*(?:["“«']([^"”»']+)["”»']|)/g;const tx=[];
 while(m=dig.exec(L)){if(m[1]){const i=m.index+m[0].indexOf(m[1]);tx.push([m.index,m[0].length,T.substr(i,m[1].length)])}else if(/que (diga|digan|ponga)/.test(m[0])){const r=/^[^,.;|]+/.exec(L.slice(m.index+m[0].length));if(r)tx.push([m.index,m[0].length+r[0].length,T.substr(m.index+m[0].length,r[0].length)])}}
 tx.forEach(([i,n,t])=>{t=limpia(t).slice(0,60);if(t&&!s.extra.includes(t)){s.extra.push(t);notas.push('Texto: '+t)}come(i,n)});
 // nombre
 const pone=(i,n)=>{let v=limpia(T.substr(i,n));const g=/^(?:mi|la|el|un|una|nuestr[oa]|su)\s+/i.exec(v);if(g)v=v.slice(g[0].length);const gen=/^(?:negocio|tienda|local|restaurante?|taquer[ií]a|barber[ií]a|est[eé]tica|gym|gimnasio|puesto|marca|empresa)\s+(?:de\s+)?(?=[A-ZÁÉÍÓÚÑ])/.exec(v);if(gen&&/^(?:negocio|tienda|local|puesto|marca|empresa)/i.test(v))v=v.slice(gen[0].length);
  v=v.split(/\s+/).slice(0,5).join(' ').slice(0,26).trim();if(v.length<2)return false;s.nombre=mayus(v);notas.push('Negocio: '+s.nombre);come(i,n);return true};
 const FINN='(?=[,.;:|\\n]|\\s(?:vend|con\\b|que\\b|en colou?r|color|de color|y (?:vend|quiero|con)|donde|ofrec|hac(?:e|emos)|a \\$|\\$|quiero|tenemos|tengo)|$)';
 m=new RegExp('(?:se llama|llamad[oa]|nombre(?: a| es| por|:)?|mi negocio es|negocio:|somos|soy)\\s+(.+?)'+FINN).exec(L);
 if(!m&&nuevo)m=new RegExp('(?:anuncio|video|publicidad|promo(?:cion)?|comercial)\\s+(?:para|de)\\s+(.+?)'+FINN).exec(L);
 let ok=false;if(m){const i=m.index+m[0].lastIndexOf(m[1]);if(!/^(?:un|una|mi|mis|unos|unas)?\s*(?:negocio|tienda|local|puesto)?$/.test(m[1])){const a=m.index;ok=pone(i,m[1].length);if(ok)come(a,i-a)}}
 if(!ok&&nuevo){m=new RegExp('^\\s*(.+?)'+FINN).exec(L);if(m&&!/^(?:quiero|vend|hazme|haz|necesito|un anuncio|hola|me gust|colou?r|por favor|crea|dame|ponme|tengo|ofrezco|\|)/.test(m[1].trim())&&m[1].trim().split(' ').length<=5&&!PRECIO.test(m[1])&&!PRECIO.test(L.slice(m.index,m.index+m[0].length+14).split(/[,;|]/)[0])&&/[a-z0-9]/.test(m[1])&&!/^(?:taqueria|barberia|estetica|gym|gimnasio|restaurante?|tienda|panaderia|pasteleria|cafeteria|boda|fiesta|negocio|comida|tacos|postres|pasteles)$/.test(m[1].trim()))pone(m.index,m[0].length)}
 if(!s.nombre&&nuevo){m=/\ben ((?:[A-ZÁÉÍÓÚÑ][\wáéíóúñü]*\s?){1,4})\s*[.!]?$/.exec(T);if(m)pone(m.index+3,m[1].length)}
 // promos, horario y dirección
 for(const re of [/\b\d\s?x\s?\d\b[^,.;|$]*/g,/\b\d{1,2}\s?%[^,.;|$]*/g,/\b(?:(?:primer[ao]?|segund[ao]|tercer[ao]?) )?(?:[a-z]+ )?gratis\b[^,.;|$]*/g]){const c=[];while(m=re.exec(L))c.push([m.index,m[0].length]);c.forEach(([i,n])=>{let w=L.substr(i,n),z=w.search(/\s(?:y|con|en) (?:colou?r|que|musica|letra|confet|fondo|efecto|vend|tac|\w+ a \$)|\s(?:colou?res|con)\b/);if(z>0)n=z;const t=mayus(limpia(T.substr(i,n))).slice(0,48);if(!s.extra.some(x=>llano(x)===llano(t))){s.extra.push(t);notas.push('Promo: '+t)}come(i,n)})}
 if(m=/(?:horario[:\s]+(?:es |de )?|abiert[oa]s?\s+|abrimos\s+|atendemos\s+)([^,;|]+?(?=[,;|]|\.(?:\s|$)|$))/.exec(L)){s.hora=mayus(limpia(T.substr(m.index,m[0].length))).slice(0,44);notas.push('Horario: '+s.hora);come(m.index,m[0].length)}
 if(m=/(?:estamos en|ubicad[oa]s? en|direccion:?|nos encuentras en)\s+([^;|]+?(?=[;|]|\.(?:\s|$)|,\s*(?:colou?r|con|que|vend|musica)|$))/.exec(L)){const i=m.index+m[0].lastIndexOf(m[1]);s.lugar=mayus(limpia(T.substr(i,m[1].length))).slice(0,48);notas.push('Lugar: '+s.lugar);come(m.index,m[0].length)}
 // colores
 let zona=L,ini=L.search(/colou?r/);const saca=(z,estricto)=>{const r=[],re=/#[0-9a-f]{6}\b|\b[a-z]+\b/g;let k;while(k=re.exec(z)){const w=k[0];if(w[0]==='#'){r.push([w.toUpperCase(),w,k.index,w.length]);continue}
   const c=COL[w]||COL[w.replace(/s$/,'')]||COL[w.replace(/es$/,'')];if(!c)continue;if(/(?:\bde|\bsabor(?: a)?)\s$/.test(z.slice(0,k.index))&&!/colou?r(?:es)? de\s$/.test(z.slice(0,k.index)))continue;if(!estricto&&(/^[^,;.|]{0,24}\$/.test(z.slice(k.index+w.length))||/(?:\bde|\bal|\bsabor(?: a)?)\s$/.test(z.slice(0,k.index))||/^(cafe|vino|limon|coral|menta|oro|plata|crema|coco|rosa[s])$/.test(w)))continue;
   let h=c,n=w,sig=/^\s(claro|clarito|pastel|oscuro|fuerte|neon|marino|vino|rey|limon|cielo)/.exec(z.slice(k.index+w.length));let len=w.length;if(sig){const x=sig[1];len+=sig[0].length;n+=' '+x;re.lastIndex=k.index+len;h=x==='marino'?'#10264F':x==='vino'?COL.vino:x==='limon'?COL.limon:x==='cielo'?COL.celeste:x==='rey'?'#0B3FD0':x==='neon'?({verde:'#39FF14',rosa:'#FF1FA2',azul:'#19E3FF',amarillo:'#F4FF1F',naranja:'#FF6A00'}[w]||h):mezcla(h,/clar|pastel/.test(x)?'#FFFFFF':'#000000',x==='pastel'?.62:/clar/.test(x)?.5:x==='oscuro'?.45:0)}
   if(!r.some(y=>y[0]===h))r.push([h,n,k.index,len])}return r};
 let cs=[];if(ini>=0){cs=saca(L.slice(ini),true).map(x=>[x[0],x[1],x[2]+ini,x[3]]);if(!cs.length)cs=saca(L.slice(0,ini),true)}else cs=saca(L,false);
 if(!cs.length)for(const[re,c]of TEMA)if(re.test(todo)){cs=c.map(w=>[COL[w],w]);break}
 if(cs.length){s.col=cs.slice(0,3).map(x=>x[0]);s.colN=cs.slice(0,3).map(x=>x[1].replace('neon','neón').replace('limon','limón').replace('cafe','café'));notas.push('Colores: '+s.colN.join(', '));cs.forEach(x=>{if(x[2]!==undefined)come(x[2],x[3])})}
 // productos con precio
 const ped=[];let i0=0;const cort=/[;|\n]|,(?!\d{3})|\.(?!\d)/g;const mete=(a,b)=>{if(b>a)ped.push([a,b])};while(m=cort.exec(L)){mete(i0,m.index);i0=m.index+1}mete(i0,L.length);
 let dio=0;const pon=p=>{const r=s.prod.find(x=>llano(x.n)===llano(p.n))||(!nuevo&&s.prod.find(x=>llano(x.n).includes(llano(p.n))));if(r)r.p=p.p||r.p;else if(s.prod.length<5)s.prod.push(p);else return;dio++;notas.push('Producto: '+p.n+(p.p?' '+p.p:''))};
 ped.forEach(([a,b])=>{let trozos=[[a,b]];// "asada a $25 y pastor a $22"
  const y=/\s(?:y|e|mas)\s/g;let k,ci=a;const g=[];while(k=y.exec(L.slice(a,b))){const c=a+k.index;if(PRECIO.test(L.slice(ci,c))){g.push([ci,c]);ci=c+k[0].length}}if(g.length){g.push([ci,b]);trozos=g}
  trozos.forEach(([c,d])=>{const p=producto(T.slice(c,d),L.slice(c,d));if(p)pon(p)})});
 // productos sin precio: "vendo pasteles, flanes y gelatinas"
 if(m=/\b(?:vend[eo]n?|vendemos|ofrecemos|hacemos|agrega(?:le)?|anade(?:le)?|productos?:)\s+([^.;|]+)/.exec(L)){const i=m.index+m[0].lastIndexOf(m[1]),z=m[1].split(/\s(?:con|que|en|a|para|quiero|colou?r\w*)\s/)[0].length;let c=i;const re=/,\s*|\s(?:y|e)\s/g,w=L.substr(i,z);let k,a=0;const g=[];while(k=re.exec(w)){g.push([a,k.index]);a=k.index+k[0].length}g.push([a,w.length]);g.forEach(([a,b])=>{if(PRECIO.test(L.slice(i+a,i+b+8)))return;let v=limpia(T.slice(i+a,i+b));for(let q=0;q<2;q++)v=v.replace(/^(?:de|los|las|el|la|unos|unas|un|una|mis|y|todo tipo de)\s+/i,'');v=v.split(/\s+/).slice(0,5).join(' ');if(v.length>2&&!/colou?r|musica|letra|confet|texto|precio/.test(llano(v)))pon({n:mayus(v),p:''})})}
 // estilo, efecto, música, velocidad
 const busca=(lista,k,nom)=>{for(const[v,re]of lista)if(re.test(L)){s[k]=v;s.propio[k]=1;notas.push(nom+': '+NOM[v]);return}};
 PIDE.forEach(([o,re,n])=>{if(re.test(L)){for(const k in o){s[k]=o[k];s.propio[k]=1}notas.push(n)}});busca(EFECTO,'efecto','Efecto');busca(MUSICA,'musica','Música');
 if(/mas rapid|rapidit|veloz|acelera/.test(L)){s.vel=1.35;notas.push('Más rápido')}else if(/mas lent|despacio|mas calm/.test(L)){s.vel=.75;notas.push('Más lento')}
 // giro: de ahí salen las frases que no escribió
 if(nuevo||s.giro==='tienda'){for(const g in GIRO)if(GIRO[g][0].test(todo+' '+llano(s.nombre)+(/uñas/i.test(texto+s.nombre)?' manicur':''))){s.giro=g;break}}
 return{s:completa(s),notas,dio}}
const NOM={confeti:'confeti',nieve:'nieve',corazones:'corazones',estrellas:'estrellas',fuego:'fuego',burbujas:'burbujas',chispas:'chispas',nada:'ninguno',cumbia:'cumbia',suave:'suave',fuerte:'fuerte'};
function completa(s){const g=GIRO[s.giro];if(!s.propio.gancho)s.gancho=g[1];if(!s.propio.frase)s.frase=g[2];if(!s.propio.boton)s.boton=g[3];const k=LOOK[s.giro];if(!s.letra){s.letra=k.letra;s.letra2=k.letra2}if(!s.estilo)s.estilo=k.estilo;if(!s.fondo)s.fondo=k.fondo;if(!s.adorno)s.adorno=k.adorno;if(!s.efecto)s.efecto=s.giro==='evento'?'confeti':'nada';
 if(!s.col.length)s.col=[...g[4]];if(s.col.length===1)s.col.push(luz(s.col[0])>.4?'#120E12':'#FFFFFF');if(s.col.length===2)s.col.push(['#FFFFFF','#120E12','#FFD21F'].find(c=>s.col.every(x=>contraste(c,x)>1.6))||'#FFFFFF');return s}
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
function mezcla(a,b,k){const x=rgb(a),y=rgb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('').toUpperCase()}
function luz(h){const[r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
function contraste(a,b){const x=luz(a),y=luz(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
return{lee,completa,mezcla,luz,contraste,NOM,GIRO,LOOK}})();
if(typeof module!=='undefined')module.exports=PEDIDO;
