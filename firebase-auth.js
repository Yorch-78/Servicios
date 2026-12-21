import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, doc, getDoc, collection, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyBXVcgqXN9DgitkCCRzK9cTRE5CWCFof9g',
  authDomain: 'agendaservicios-56376.firebaseapp.com',
  projectId: 'agendaservicios-56376',
  storageBucket: 'agendaservicios-56376.firebasestorage.app',
  messagingSenderId: '716862272663',
  appId: '1:716862272663:web:966d0526fe41a080e165d2'
};
const ADMIN_UID = 'bsntwfa5HVZjkPZQyMdyXSBiNUz1';
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = id => document.getElementById(id);
const status = message => { $('authStatus').textContent = message; const out=$('adminStatus'); if(out) out.textContent=message; };
const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleUpperCase('es-ES');
let mode = 'worker';
let stopTablesListener = null;
function setFirebaseStatus(message, kind='info') {
  const el = $('firebaseConnectionStatus');
  if (el) { el.textContent = message; el.dataset.state = kind; }
}
function startTablesListener() {
  if (stopTablesListener) return;
  setFirebaseStatus('Conectando con Firestore y consultando las tablas oficiales…');
  stopTablesListener = onSnapshot(collection(db, 'tablas'), snapshot => {
    const today = new Date();
    const todayISO = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    const tables = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(t => typeof t.tipo === 'string' && typeof t.fechaAplicacion === 'string' && typeof t.contenido === 'string')
      .sort((a,b) => a.fechaAplicacion.localeCompare(b.fechaAplicacion));
    const latest = { salary: null, differences: null };
    for (const t of tables.filter(t => t.fechaAplicacion <= todayISO)) {
      const type = String(t.tipo).toUpperCase();
      if (type === 'SALARIAL') latest.salary = { name: t.nombreArchivo || 'Tabla salarial', csv: t.contenido, rows: Math.max(0, t.contenido.split(/\r?\n/).filter(Boolean).length - 1), official: true, source: 'Firebase', fechaAplicacion: t.fechaAplicacion };
      if (type === 'DIFERENCIAS') latest.differences = { name: t.nombreArchivo || 'Tabla diferencias', csv: t.contenido, rows: Math.max(0, t.contenido.split(/\r?\n/).filter(Boolean).length - 1), official: true, source: 'Firebase', fechaAplicacion: t.fechaAplicacion };
    }
    setFirebaseStatus(`Conectada con Firebase. Se han recibido ${tables.length} registros de tablas oficiales.`, 'success');
    window.dispatchEvent(new CustomEvent('firebase-tables-updated', { detail: { tables: latest, count: tables.length } }));
  }, error => {
    setFirebaseStatus(`No se ha podido conectar con Firestore: ${error.message}`, 'error');
    window.dispatchEvent(new CustomEvent('firebase-tables-error', { detail: { message: error.message } }));
  });
}
function showMode(next) {
  mode = next;
  $('workerLogin').hidden = next !== 'worker';
  $('adminLogin').hidden = next !== 'admin';
  $('workerMode').className = next === 'worker' ? 'primary' : 'secondary';
  $('adminMode').className = next === 'admin' ? 'primary' : 'secondary';
  status(next === 'worker' ? 'Introduce el nombre y el correo que figuran en la lista autorizada.' : 'Acceso reservado a la cuenta administradora.');
}
$('workerMode').addEventListener('click', () => showMode('worker'));
$('adminMode').addEventListener('click', () => showMode('admin'));
$('sendWorkerLink').addEventListener('click', async () => {
  const name = $('workerName').value.trim();
  const email = $('workerEmail').value.trim().toLowerCase();
  if (!name || !email) return status('Introduce el nombre completo y el correo electrónico.');
  try {
    await sendSignInLinkToEmail(auth, email, { url: window.location.href.split('?')[0], handleCodeInApp: true });
    localStorage.setItem('as_pwa_pending_email', email);
    localStorage.setItem('as_pwa_pending_name', name);
    status('Te hemos enviado un enlace al correo. Ábrelo desde este mismo dispositivo para completar el acceso.');
  } catch (error) { status(`No se pudo enviar el enlace: ${error.message}`); }
});
$('adminSignIn').addEventListener('click', async () => {
  const email = $('adminEmail').value.trim();
  const password = $('adminPassword').value;
  if (!email || !password) return status('Introduce el correo y la contraseña.');
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    if (credential.user.uid !== ADMIN_UID) { await signOut(auth); throw new Error('Esta cuenta no tiene permisos de administrador.'); }
  } catch (error) { status(`No se pudo iniciar sesión: ${error.message}`); }
});
async function finishEmailLink() {
  if (!isSignInWithEmailLink(auth, window.location.href)) return;
  let email = localStorage.getItem('as_pwa_pending_email');
  if (!email) email = prompt('Confirma el correo al que hemos enviado el enlace:');
  if (!email) return status('Falta confirmar el correo para completar el acceso.');
  try {
    const credential = await signInWithEmailLink(auth, email.trim().toLowerCase(), window.location.href);
    const user = credential.user;
    if (!user.emailVerified) throw new Error('El correo todavía no figura como verificado.');
    const workerRef = doc(db, 'trabajadores', user.email.toLowerCase());
    const snapshot = await getDoc(workerRef);
    const expectedName = localStorage.getItem('as_pwa_pending_name') || '';
    if (!snapshot.exists() || snapshot.data().activo !== true || norm(snapshot.data().nombre) !== norm(expectedName)) {
      await signOut(auth);
      throw new Error('El trabajador no está autorizado o el nombre no coincide con el registro. Contacta con el administrador.');
    }
    localStorage.removeItem('as_pwa_pending_email');
    localStorage.removeItem('as_pwa_pending_name');
    history.replaceState({}, document.title, window.location.pathname);
  } catch (error) { status(`No se pudo validar el acceso: ${error.message}`); }
}
function showAuthenticated(user) {
  const admin = user.uid === ADMIN_UID;
  startTablesListener();
  document.body.classList.remove('auth-locked');
  $('authGate').hidden = true;
  $('workerSignOut').hidden = true;
  $('accountStatus').textContent = admin ? 'Sesión de administrador activa. La administración de tablas y trabajadores corresponde al Administrador.' : `Sesión de trabajador autorizada: ${user.email || ''}`;
  $('signOut').hidden = false;
}
onAuthStateChanged(auth, async user => {
  if (!user) {
    if (stopTablesListener) { stopTablesListener(); stopTablesListener = null; }
    document.body.classList.add('auth-locked'); $('authGate').hidden = false;
    $('workerSignOut').hidden = true;
    setFirebaseStatus('Sin sesión iniciada. Inicia sesión para consultar las tablas oficiales.');
    return;
  }
  if (user.uid === ADMIN_UID) return showAuthenticated(user);
  if (!user.emailVerified || !user.email) { await signOut(auth); status('El correo debe estar verificado.'); return; }
  try {
    const snap = await getDoc(doc(db, 'trabajadores', user.email.toLowerCase()));
    if (!snap.exists() || snap.data().activo !== true) throw new Error('Trabajador no autorizado o inactivo.');
    // La comparación del nombre se realiza durante el flujo de enlace de acceso.
    if (localStorage.getItem('as_pwa_pending_name')) {
      if (norm(snap.data().nombre) !== norm(localStorage.getItem('as_pwa_pending_name'))) throw new Error('El nombre no coincide con el registro.');
      localStorage.removeItem('as_pwa_pending_name'); localStorage.removeItem('as_pwa_pending_email');
    }
    showAuthenticated(user);
  } catch (error) { await signOut(auth); document.body.classList.add('auth-locked'); $('authGate').hidden = false; status(error.message); }
});
$('signOut').addEventListener('click', () => signOut(auth));
$('workerSignOutBtn').addEventListener('click', () => signOut(auth));
showMode('worker');
finishEmailLink();
