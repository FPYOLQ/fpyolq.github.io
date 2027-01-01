/* Cuenta de Chispa en la página: es la misma de la app Chispa Studio (misma sesión en este navegador).
   Con cuenta se prenden los avisos de novedades; sin cuenta no hay avisos. */
(() => {
'use strict';

const NUBE_URL = 'https://ohzffiswisiczjxepvuu.supabase.co';
const NUBE_LLAVE = 'sb_publishable_rX1fPIQYI6XVi9BKJuyx2w_x9N76JAn';
const LLAVE_AVISOS = 'BDMeF81JDQa4OcVNAv41lziF2cmwOMyE4sLVCHzp9dEjuj7cbct3fd1oGEjcLB05KisE1cHAjfKAbsQ18F2Z4LU';   // pública: solo sirve para recibir avisos
const SESION = 'sb-ohzffiswisiczjxepvuu-auth-token';
const APP = 'chispa.studio.v2';                        // donde la app recuerda si este navegador tiene avisos
const PAGINA = 'https://chispastudiomx.com/';
const LINK_CORREO = 'https://fpyolq.github.io/studio/';   // el que ya está autorizado para los correos de confirmación
const WHATS = '526442107795';

const $ = (id) => document.getElementById(id);
const S = { nube: null, sesion: null, perfil: null, admin: false, tel: 'falta', listo: false };
let modo = 'entrar', ocupado = false, notaFija = '', mudo = false, enCarga = null;

/* ---------- La nube se carga hasta que hace falta ---------- */
let cargaNube = null;
function nube() {
  if (S.nube) return Promise.resolve(S.nube);
  if (!cargaNube) cargaNube = new Promise((ok, no) => {
    const listo = () => {
      try {
        S.nube = window.supabase.createClient(NUBE_URL, NUBE_LLAVE);
        // Si entra o sale desde la app en otra pestaña, la página se entera.
        S.nube.auth.onAuthStateChange((ev, ses) => {
          if (mudo || !S.listo) return;   // lo que hace esta página lo pinta ella misma
          const antes = S.sesion ? S.sesion.user.id : null, ahora = ses ? ses.user.id : null;
          if (antes !== ahora) setTimeout(() => cargar().catch(() => {}), 0);
        });
        ok(S.nube);
      } catch (e) { cargaNube = null; no(e); }
    };
    if (window.supabase && window.supabase.createClient) return listo();
    const s = document.createElement('script');
    s.src = 'studio/nube.js';
    s.onload = listo;
    s.onerror = () => { cargaNube = null; s.remove(); no(new Error('fetch')); };
    document.head.appendChild(s);
  });
  return cargaNube;
}
const bien = (r) => { if (r.error) throw r.error; return r.data; };
const accion = async (nombre, datos) => bien(await (await nube()).rpc(nombre, datos));

function traducir(e) {
  const m = String((e && (e.message || e.error_description || e.msg)) || e || '');
  if (/Invalid login credentials/i.test(m)) return 'El correo o la contraseña no coinciden.';
  if (/already (been )?registered|already exists/i.test(m)) return 'Ese correo ya tiene cuenta. Entra con tu contraseña.';
  if (/not authorized|cannot be used/i.test(m)) return 'Por ahora no pudimos crear tu cuenta con ese correo. Escríbenos por WhatsApp y lo arreglamos.';
  if (/Email not confirmed/i.test(m)) return 'Falta confirmar tu correo. Abre el mensaje que te mandamos y toca el enlace.';
  if (/password/i.test(m) && /(short|weak|least|characters)/i.test(m)) return 'Esa contraseña es muy corta o muy fácil. Usa al menos 8 caracteres.';
  if (/valid email|invalid.*email|email.*invalid/i.test(m)) return 'Revisa tu correo, parece que le falta algo.';
  if (/rate limit|too many|security purposes/i.test(m)) return 'Fueron muchos intentos seguidos. Espera un minuto y prueba otra vez.';
  if (/fetch|network|load failed|conexi/i.test(m)) return 'No hay conexión. Revisa tu internet e intenta otra vez.';
  if (/^(Revisa|El enlace|Acabas|Ya mandaste|Solo para|Entra a tu cuenta|No pudimos|Hay mucha)/.test(m)) return m;
  return 'Algo salió mal. Intenta otra vez.';
}

/* ---------- Avisos en este navegador ---------- */
const puede = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function sinAvisos() {
  const ua = navigator.userAgent;
  const iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1 && !('PushManager' in window));
  return iphone ? 'iphone' : /FBAN|FBAV|Instagram|Line\//.test(ua) ? 'visor' : 'nopuede';
}
const aBytes = (s) => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); return Uint8Array.from(atob(t + '='.repeat((4 - (t.length % 4)) % 4)), (c) => c.charCodeAt(0)); };
const aTexto = (b) => btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const recuerdo = () => { try { const d = JSON.parse(localStorage.getItem(APP) || 'null'); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; } };
const recordar = (si) => { try { const d = recuerdo(); d.avisos = si; localStorage.setItem(APP, JSON.stringify(d)); } catch (e) { /* sin almacenamiento */ } };

// El servicio de avisos es el de la app: así la página y la app comparten un solo registro por navegador.
async function registro() {
  const reg = await navigator.serviceWorker.register('studio/sw.js', { scope: 'studio/' });
  if (reg.active) return reg;
  const sw = reg.installing || reg.waiting;
  if (!sw) throw new Error('sinsw');
  await new Promise((ok, no) => {
    const t = setTimeout(() => no(new Error('sinsw')), 12000);
    const ve = () => { if (sw.state === 'activated') { clearTimeout(t); ok(); } else if (sw.state === 'redundant') { clearTimeout(t); no(new Error('sinsw')); } };
    sw.addEventListener('statechange', ve); ve();
  });
  return reg;
}
async function suscribir(reg) {
  const ya = await reg.pushManager.getSubscription();
  if (ya) {
    const k = ya.options && ya.options.applicationServerKey;
    if (!k || aTexto(k) === LLAVE_AVISOS) return ya;
    await ya.unsubscribe();
  }
  return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: aBytes(LLAVE_AVISOS) });
}
async function apuntar() {
  const sub = await suscribir(await registro()), j = sub.toJSON();
  await accion('guardar_aviso', { e: sub.endpoint, p: j.keys.p256dh, a: j.keys.auth });
}
// Pide el permiso (tiene que venir de un toque) y apunta este navegador a la cuenta.
async function activarAqui() {
  if (!puede()) return sinAvisos();
  if (Notification.permission === 'denied') return 'bloqueado';
  const p = await Promise.race([Notification.requestPermission(), new Promise((ok) => setTimeout(() => ok('espera'), 45000))]);
  if (p !== 'granted') return p === 'denied' ? 'bloqueado' : 'falta';
  await apuntar();
  recordar(true);
  return 'si';
}
// Al abrir la página con la cuenta puesta: sin preguntar nada, ve cómo está este navegador.
async function revisarAqui() {
  if (!puede()) return sinAvisos();
  if (Notification.permission === 'denied') return 'bloqueado';
  if (Notification.permission !== 'granted' || recuerdo().avisos !== true) return 'falta';
  try { await apuntar(); return 'si'; } catch (e) { return 'falta'; }
}
async function soltarAqui() {
  try {
    if (!puede()) return;
    const reg = await navigator.serviceWorker.getRegistration('studio/');
    const sub = reg && await reg.pushManager.getSubscription();
    if (sub) await accion('quitar_aviso', { e: sub.endpoint });
  } catch (e) { /* se borra sola cuando deje de existir */ }
}

/* ---------- Datos de la cuenta ---------- */
function cargar() {
  if (!enCarga) enCarga = traer().finally(() => { enCarga = null; });
  return enCarga;
}
async function traer() {
  const n = await nube();
  const ses = bien(await n.auth.getSession()).session;
  S.sesion = ses || null;
  if (!ses) { S.perfil = null; S.admin = false; S.tel = 'falta'; S.listo = true; notaFija = ''; pintar(); return; }
  const [p, a] = await Promise.all([
    n.from('perfiles').select('*').eq('id', ses.user.id).maybeSingle(),
    n.rpc('es_admin')
  ]);
  if (p.error) throw p.error;
  S.perfil = p.data || {};
  S.admin = !a.error && !!a.data;
  S.listo = true;
  pintar();
  S.tel = await revisarAqui();
  pintar();
  if (S.admin) resumen();
}
const nombre = () => (S.perfil && S.perfil.nombre) || '';
const quiere = () => !!(S.perfil && S.perfil.novedades);

/* ---------- Lo que se ve ---------- */
const NOTAS = {
  si: 'Prendidos. Te llegan a este navegador, y también te avisamos cuando tu video esté listo.',
  falta: 'Prendidos en tu cuenta. Falta permitirlos en este navegador.',
  bloqueado: 'Prendidos en tu cuenta, pero este navegador los tiene bloqueados. Permítelos en los ajustes del sitio y recarga esta página.',
  iphone: 'Prendidos en tu cuenta. En iPhone llegan por la app: ábrela en Safari, ponla en tu pantalla de inicio y prende ahí los avisos.',
  visor: 'Prendidos en tu cuenta. Para recibirlos en este teléfono, abre esta página en Chrome, entra a tu cuenta y permite los avisos.',
  nopuede: 'Prendidos en tu cuenta. Este navegador no permite avisos: te llegan donde tengas la app con los avisos prendidos.'
};
function pintar() {
  const dentro = !!S.sesion;
  const cta = $('cu-abre');
  cta.querySelector('span').textContent = dentro ? 'Cuenta' : 'Entrar';
  cta.setAttribute('aria-label', dentro ? 'Mi cuenta' : 'Entrar o crear cuenta');
  cta.classList.toggle('dentro', dentro);

  $('av-fuera').hidden = dentro;
  $('av-dentro').hidden = !dentro;
  $('av-admin').hidden = !(dentro && S.admin);
  if (dentro) {
    const on = quiere();
    $('av-hola').textContent = (nombre() ? 'Hola, ' + nombre() + '. ' : '') + 'Cuando estrenemos un video o haya una oferta, te avisamos.';
    $('av-sw').setAttribute('aria-checked', String(on));
    $('av-nota').textContent = notaFija || (on ? NOTAS[S.tel] : 'Apagados. Préndelos y te enteras antes que nadie.');
    $('av-aqui').hidden = !(on && S.tel === 'falta');
    $('av-app').hidden = !(on && (S.tel === 'iphone' || S.tel === 'nopuede'));
  }

  $('cu-form').hidden = dentro;
  $('cu-dentro').hidden = !dentro;
  if (dentro) {
    $('cu-quien').textContent = nombre() ? 'Hola, ' + nombre() : 'Tu cuenta';
    $('cu-correo-txt').textContent = (S.sesion.user.email || '') + '. Es la misma cuenta de la app Chispa Studio.';
    $('cu-avisos').textContent = quiere() ? 'Ver mis avisos' : 'Avísame de novedades';
  }
}
function pintarForma() {
  const crear = modo === 'crear';
  $('cu-titulo').textContent = crear ? 'Crea tu cuenta' : 'Entra a tu cuenta';
  $('cu-sub').textContent = crear ? 'Es gratis. Con ella pides tus videos en la app y te avisamos de lo nuevo.' : 'Es la misma cuenta de la app Chispa Studio.';
  $('cu-nombres').hidden = $('cu-tel-g').hidden = $('cu-acepto-g').hidden = !crear;
  $('cu-clave').autocomplete = crear ? 'new-password' : 'current-password';
  $('cu-clave-txt').textContent = crear ? 'Contraseña (mínimo 8)' : 'Contraseña';
  $('cu-btn').textContent = crear ? 'Crear cuenta' : 'Entrar';
  $('cu-cambia').textContent = crear ? 'Ya tengo cuenta' : '¿No tienes cuenta? Créala aquí';
  $('cu-olvide').hidden = crear;
}
const error = (t) => { const e = $('cu-error'); e.textContent = t || ''; e.hidden = !t; };
const info = (t) => { const e = $('cu-info'); e.textContent = t || ''; e.hidden = !t; };
function ocupar(btn, texto) { btn.dataset.txt = btn.textContent; btn.textContent = texto; btn.disabled = true; }
function liberar(btn) { btn.disabled = false; if (btn.dataset.txt) btn.textContent = btn.dataset.txt; }

/* ---------- Entrar, crear y salir ---------- */
const dlg = $('mi-cuenta');
function abrir(m) {
  if (m) modo = m;
  error(); info(); pintarForma(); pintar();
  if (!dlg.open) dlg.showModal();
  if (!S.sesion) $(modo === 'crear' ? 'cu-nombre' : 'cu-correo').focus();
  nube().catch(() => {});   // se adelanta mientras escriben
}
async function alEnviar(e) {
  e.preventDefault();
  const crear = modo === 'crear';
  const correo = $('cu-correo').value.trim().toLowerCase(), clave = $('cu-clave').value;
  const nom = $('cu-nombre').value.trim(), ape = $('cu-apellido').value.trim(), tel = $('cu-tel').value.replace(/\D/g, '');
  error(); info();
  if (crear && nom.length < 2) return error('Escribe tu nombre.');
  if (crear && ape.length < 2) return error('Escribe tu apellido.');
  if (crear && tel.length !== 10) return error('Escribe tu número de WhatsApp a 10 dígitos.');
  if (!/^\S+@\S+\.\S+$/.test(correo)) return error('Escribe tu correo completo.');
  if (clave.length < (crear ? 8 : 1)) return error(crear ? 'Tu contraseña necesita al menos 8 caracteres.' : 'Escribe tu contraseña.');
  if (crear && !$('cu-acepto').checked) return error('Para seguir, acepta el aviso de privacidad.');
  const btn = $('cu-btn');
  ocupar(btn, crear ? 'Creando tu cuenta…' : 'Entrando…');
  mudo = true;
  try {
    const n = await nube();
    const r = crear
      ? await n.auth.signUp({ email: correo, password: clave, options: { data: { telefono: tel }, emailRedirectTo: LINK_CORREO } })
      : await n.auth.signInWithPassword({ email: correo, password: clave });
    if (r.error) throw r.error;
    if (crear && r.data.user && Array.isArray(r.data.user.identities) && !r.data.user.identities.length) throw new Error('User already registered');
    if (!r.data.session) {
      modo = 'entrar'; $('cu-clave').value = '';
      liberar(btn); pintarForma(); mudo = false;
      return info('Te mandamos un correo para confirmar tu cuenta. Ábrelo, toca el enlace y vuelve aquí para entrar.');
    }
    S.sesion = r.data.session;
    if (crear) {
      // Si esto falla no se pierde la cuenta: la app le vuelve a pedir sus datos al abrirla.
      try { bien(await n.from('perfiles').update({ nombre: nom, apellido: ape, telefono: tel, acepto_aviso: new Date().toISOString() }).eq('id', S.sesion.user.id)); } catch (er) { /* sigue */ }
    }
    await cargar();
    $('cu-forma').reset();
    liberar(btn); modo = 'entrar'; pintarForma();
    if (abrir.luego === 'avisos') { abrir.luego = null; dlg.close(); irAvisos(); }
    else $('cu-avisos').focus();
  } catch (er) {
    liberar(btn);
    if (!S.perfil) S.sesion = null;
    error(traducir(er));
  }
  mudo = false;
}
async function salir() {
  const btn = $('cu-salir');
  ocupar(btn, 'Saliendo…');
  mudo = true;
  try {
    await Promise.race([soltarAqui(), new Promise((ok) => setTimeout(ok, 4000))]);
    await (await nube()).auth.signOut();
  } catch (e) { /* aunque falle la red, aquí se cierra */ }
  S.sesion = null; S.perfil = null; S.admin = false; notaFija = '';
  mudo = false;
  liberar(btn); pintarForma(); pintar();
  dlg.close();
}
function irAvisos() {
  const sec = $('avisos');
  sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => $(S.sesion ? 'av-sw' : 'av-entrar').focus({ preventScroll: true }), 450);
}

/* ---------- Prender y apagar las novedades ---------- */
async function prender(soloAqui) {
  if (ocupado || !S.sesion) return;
  ocupado = true; notaFija = 'Un momento…'; pintar();
  let tel = S.tel, fallo = '';
  try { tel = await activarAqui(); } catch (e) { tel = puede() ? 'falta' : sinAvisos(); fallo = 'No pudimos prenderlos en este navegador. Intenta otra vez.'; }
  try {
    if (!soloAqui || !quiere()) { await accion('novedades_en_app', { quiere: true }); S.perfil.novedades = true; }
    S.tel = tel; notaFija = fallo;
    if (tel === 'si') {
      let n = 0;
      try { n = await accion('probar_aviso'); } catch (e) { n = 0; }
      notaFija = n ? 'Listo. Te mandamos uno de prueba para que veas cómo llega.' : '';
    }
  } catch (e) { notaFija = traducir(e); }
  ocupado = false; pintar();
  if (S.admin) resumen();
}
async function apagar() {
  if (ocupado || !S.sesion) return;
  ocupado = true; notaFija = 'Un momento…'; pintar();
  try { await accion('novedades_en_app', { quiere: false }); S.perfil.novedades = false; notaFija = 'Apagados. Ya no te mandamos novedades.'; }
  catch (e) { notaFija = traducir(e); }
  ocupado = false; pintar();
  if (S.admin) resumen();
}

/* ---------- Solo Chispa: mandar una novedad ---------- */
let cuantos = 0, porMandar = null;
async function resumen() {
  try {
    const r = await accion('novedades_resumen') || {};
    cuantos = (r.pagina || 0) + (r.app || 0);
    const u = (r.enviadas || [])[0];
    $('ad-n').textContent = (cuantos ? 'Hoy le llega a ' + cuantos + (cuantos === 1 ? ' teléfono' : ' teléfonos') + ' con los avisos prendidos.' : 'Todavía nadie tiene prendidos los avisos.')
      + (u ? ' La última fue «' + u.titulo + '», el ' + new Date(u.creado).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) + '.' : '');
  } catch (e) { $('ad-n').textContent = ''; }
}
function novedad() {
  const t = $('ad-t').value.trim(), c = $('ad-c').value.trim();
  if (t.length < 3) { $('ad-nota').textContent = 'Ponle un título.'; $('ad-t').focus(); return null; }
  if (c.length < 3) { $('ad-nota').textContent = 'Escribe el mensaje.'; $('ad-c').focus(); return null; }
  return { titulo: t, cuerpo: c, url: PAGINA + $('ad-u').value };
}
function soltarMandar() { clearTimeout(porMandar); porMandar = null; $('ad-manda').textContent = 'Mandar a todos'; }
async function mandar(prueba) {
  if (ocupado) return;
  const n = novedad();
  if (!n) return soltarMandar();
  const btn = $(prueba ? 'ad-prueba' : 'ad-manda');
  if (!prueba && !porMandar) {   // primer toque: pregunta; el segundo manda
    if (!cuantos) { $('ad-nota').textContent = 'Todavía nadie tiene prendidos los avisos.'; return; }
    btn.textContent = 'Sí, mandar a ' + cuantos;
    $('ad-nota').textContent = 'Le va a llegar a ' + cuantos + (cuantos === 1 ? ' teléfono' : ' teléfonos') + '. Toca otra vez para mandarlo.';
    porMandar = setTimeout(() => { soltarMandar(); $('ad-nota').textContent = ''; }, 8000);
    return;
  }
  soltarMandar();
  ocupado = true; ocupar(btn, 'Mandando…');
  try {
    const k = await accion('novedades_mandar', { titulo: n.titulo, cuerpo: n.cuerpo, url: n.url, prueba: !!prueba });
    if (prueba) $('ad-nota').textContent = k ? 'Te mandamos la prueba a ' + (k === 1 ? 'tu teléfono' : 'tus ' + k + ' teléfonos') + '. A nadie más.' : 'No tienes avisos prendidos en ningún teléfono. Préndelos arriba y prueba otra vez.';
    else { $('ad-nota').textContent = 'Listo. Salió a ' + k + (k === 1 ? ' teléfono.' : ' teléfonos.'); $('ad-forma').reset(); }
  } catch (e) { $('ad-nota').textContent = traducir(e); }
  liberar(btn); ocupado = false;
  if (!prueba) resumen();
}

/* ---------- Botones ---------- */
$('cu-abre').onclick = () => { abrir.luego = null; abrir('entrar'); };
$('av-entrar').onclick = () => { abrir.luego = 'avisos'; abrir('entrar'); };
$('cu-cierra').onclick = () => dlg.close();
dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
$('cu-forma').onsubmit = alEnviar;
$('cu-cambia').onclick = () => { modo = modo === 'crear' ? 'entrar' : 'crear'; error(); info(); pintarForma(); $(modo === 'crear' ? 'cu-nombre' : 'cu-correo').focus(); };
$('cu-olvide').href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent('Hola, olvidé mi contraseña de Chispa Studio. Mi correo es: ');
$('cu-salir').onclick = salir;
$('cu-avisos').onclick = () => { const ya = quiere(); dlg.close(); irAvisos(); if (!ya) prender(); };
$('av-sw').onclick = () => (quiere() ? apagar() : prender());
$('av-aqui').onclick = () => prender(true);
$('ad-prueba').onclick = () => mandar(true);
$('ad-forma').onsubmit = (e) => { e.preventDefault(); mandar(false); };

/* ---------- Al abrir ---------- */
pintarForma();
let hay = false;
try { hay = !!localStorage.getItem(SESION); } catch (e) { hay = false; }
if (hay) {   // ya había entrado, aquí o en la app: se nota desde el primer momento
  $('cu-abre').querySelector('span').textContent = 'Cuenta';
  const ya = () => cargar().catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(ya, { timeout: 2500 }); else setTimeout(ya, 600);
}
})();
