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
const status = message => {
  const el = $('authStatus');
  if (el) el.textContent = message;
  const out = $('adminStatus');
  if (out) out.textContent = message;
};
const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleUpperCase('es-ES');
let mode = 'worker';
let stopTablesListener = null;
// Evita que onAuthStateChanged compita con la validación del enlace recién abierto.
let processingEmailLink = isSignInWithEmailLink(auth, window.location.href);

function setFirebaseStatus(message, kind='info') {
  const el = $('firebaseConnectionStatus');
  if (el) { el.textContent = message; el.dataset.state = kind; }
}
function friendlyFirestoreError(error) {
  if (error?.code === 'permission-denied') return 'Firebase ha rechazado la consulta de autorización. Comprueba los permisos de Firestore para trabajadores verificados.';
  if (error?.code === 'unavailable' || error?.code === 'deadline-exceeded') return 'No se ha podido conectar con Firebase. Comprueba la conexión e inténtalo más tarde.';
  if (error?.code === 'unauthenticated') return 'Firebase no reconoce la sesión verificada. Vuelve a solicitar un enlace de acceso.';
  return error?.message || 'Se ha producido un error al consultar la autorización.';
}
async function getActiveWorker(email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  let snapshot;

  try {
    snapshot = await getDoc(doc(db, 'trabajadores', normalizedEmail));
  } catch (error) {
    console.error('[ACCESO][FIRESTORE] Error consultando trabajador:', {
      email: normalizedEmail,
      code: error?.code || 'sin-codigo',
      message: error?.message || String(error)
    });
    throw error;
  }

  if (!snapshot.exists()) {
    const error = new Error('Este correo no figura en la lista de trabajadores autorizados. Contacta con el Administrador.');
    error.code = 'worker/not-found';
    throw error;
  }

  const worker = snapshot.data();

  if (worker.activo !== true) {
    const error = new Error('Este trabajador está desactivado. Contacta con el Administrador.');
    error.code = 'worker/inactive';
    throw error;
  }

  return worker;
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
    setFirebaseStatus(`No se ha podido consultar Firestore: ${friendlyFirestoreError(error)}`, 'error');
    window.dispatchEvent(new CustomEvent('firebase-tables-error', { detail: { message: friendlyFirestoreError(error) } }));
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
  // Guardar antes del envío: así el navegador ya tiene los datos al cambiar a la app de correo.
  localStorage.setItem('as_pwa_pending_email', email);
  localStorage.setItem('as_pwa_pending_name', name);
  try {
    await sendSignInLinkToEmail(auth, email, { url: window.location.href.split('?')[0], handleCodeInApp: true });
    status('Te hemos enviado un enlace al correo. Ábrelo para completar el acceso. Si lo abres en otro navegador o dispositivo, confirma el mismo correo.');
  } catch (error) {
    localStorage.removeItem('as_pwa_pending_email');
    localStorage.removeItem('as_pwa_pending_name');
    status(`No se pudo enviar el enlace: ${friendlyFirestoreError(error)}`);
  }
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
  if (!processingEmailLink) return;

  let email = localStorage.getItem('as_pwa_pending_email');
  if (!email) email = prompt('Confirma el correo al que hemos enviado el enlace:');

  if (!email) {
    processingEmailLink = false;
    return status('Falta confirmar el correo para completar el acceso.');
  }

  let signedIn = false;
  let stage = 'firebase-email-link';

  try {
    const credential = await signInWithEmailLink(
      auth,
      email.trim().toLowerCase(),
      window.location.href
    );

    signedIn = true;
    const user = credential.user;

    console.info('[ACCESO] Enlace aceptado:', {
      email: user.email,
      emailVerified: user.emailVerified,
      uid: user.uid
    });

    stage = 'email-verification';

    if (!user.emailVerified || !user.email) {
      const error = new Error('El correo todavía no figura como verificado.');
      error.code = 'auth/email-not-verified';
      throw error;
    }

    stage = 'firestore-worker-lookup';
    const worker = await getActiveWorker(user.email);

    stage = 'worker-name-check';
    const expectedName = localStorage.getItem('as_pwa_pending_name') || '';

    if (expectedName && norm(worker.nombre) !== norm(expectedName)) {
      const error = new Error('El nombre no coincide con el registro del Administrador.');
      error.code = 'worker/name-mismatch';
      throw error;
    }

    localStorage.removeItem('as_pwa_pending_email');
    localStorage.removeItem('as_pwa_pending_name');

    history.replaceState({}, document.title, window.location.pathname);
    processingEmailLink = false;

    console.info('[ACCESO] Trabajador autorizado:', user.email);
    showAuthenticated(user);

  } catch (error) {
    console.error('[ACCESO] Falló la validación:', {
      stage,
      code: error?.code || 'sin-codigo',
      message: error?.message || String(error),
      name: error?.name || 'Error'
    });

    if (signedIn) {
      await signOut(auth).catch(signOutError => {
        console.error('[ACCESO] Error al cerrar sesión:', signOutError);
      });
    }

    processingEmailLink = false;

    const code = error?.code ? ` [${error.code}]` : ` [fase: ${stage}]`;

    status(`No se pudo validar el acceso${code}: ${error?.message || 'Error desconocido.'}`);
  }
}
    showAuthenticated(user);
  } catch (error) {
    if (signedIn) await signOut(auth).catch(() => {});
    processingEmailLink = false;
    status(`No se pudo validar el acceso: ${error.message}`);
  }
}
function showAuthenticated(user) {
  startTablesListener();
  document.body.classList.remove('auth-locked');
  $('authGate').hidden = true;
  $('workerSignOut').hidden = true;
  $('accountStatus').textContent = user.uid === ADMIN_UID
    ? 'Sesión de administrador activa. La administración de tablas y trabajadores corresponde al Administrador.'
    : `Sesión de trabajador autorizada: ${user.email || ''}`;
  $('signOut').hidden = false;
}
onAuthStateChanged(auth, async user => {
  if (processingEmailLink) return;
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
    await getActiveWorker(user.email);
    showAuthenticated(user);
  } catch (error) {
    console.error('[ACCESO][SESION] No se pudo validar la sesión:', {
      email: user.email,
      code: error?.code || 'sin-codigo',
      message: error?.message || String(error)
    });

    await signOut(auth).catch(signOutError => {
      console.error('[ACCESO][SESION] Falló signOut:', signOutError);
    });

    document.body.classList.add('auth-locked');
    $('authGate').hidden = false;

    const code = error?.code ? ` [${error.code}]` : '';
    status(`No se pudo validar el acceso${code}: ${error?.message || 'Error desconocido.'}`);
  }
});
$('signOut').addEventListener('click', () => signOut(auth));
$('workerSignOutBtn').addEventListener('click', () => signOut(auth));
showMode('worker');
finishEmailLink();
