/* PetCare original interface with browser-local demonstration accounts. */
function emptyData() { return {pets:[],appointments:[],records:[]}; }
const CARE_TIPS = [
  {
    id: 'tip-1',
    species: 'Dog',
    topic: 'Nutrition & Hydration',
    title: 'Balanced Daily Feeding & Fresh Water',
    summary: 'Consistent meal schedules stabilize digestion and make appetite changes easy to spot early.',
    checklist: [
      'Measure kibble or fresh food portions by target body weight',
      'Refresh water bowls twice daily and scrub weekly',
      'Keep grapes, onions, xylitol, and chocolate strictly out of reach'
    ]
  },
  {
    id: 'tip-2',
    species: 'Cat',
    topic: 'Enrichment & Behavior',
    title: 'Vertical Territory & Hydration Stations',
    summary: 'Cats feel safer and drink more water when bowls are placed away from food and litter boxes.',
    checklist: [
      'Provide at least one tall scratching post or window perch',
      'Use wide, shallow ceramic bowls to prevent whisker fatigue',
      'Schedule 15 minutes of interactive wand play before bedtime'
    ]
  },
  {
    id: 'tip-3',
    species: 'Bird',
    topic: 'Habitat & Air Quality',
    title: 'Safe Household Air & Foraging Enrichment',
    summary: 'Avian respiratory systems are ultra-sensitive to household fumes and aerosols.',
    checklist: [
      'Avoid PTFE/Teflon non-stick pans, scented candles, and aerosol sprays',
      'Offer 10–12 hours of uninterrupted dark sleep each night',
      'Rotate natural wood perches of varying diameters for foot health'
    ]
  },
  {
    id: 'tip-4',
    species: 'Rabbit',
    topic: 'Dental & Gut Health',
    title: 'Unlimited Hay for Continuous Digestion',
    summary: 'A rabbit’s digestive tract and continuously growing teeth rely on coarse long-strand fiber.',
    checklist: [
      'Keep 80%+ of daily diet as fresh Timothy or Orchard grass hay',
      'Serve a daily cup of leafy greens like romaine, cilantro, or bok choy',
      'Monitor daily fecal pellets—any slowdown requires prompt vet care'
    ]
  },
  {
    id: 'tip-5',
    species: 'All Pets',
    topic: 'Preventative Care',
    title: 'Monthly Nose-to-Tail Home Health Check',
    summary: 'A calm five-minute check once a month helps you catch lumps, ear irritation, or dental tartar early.',
    checklist: [
      'Check eyes and ears for redness, discharge, or unusual odor',
      'Part fur to inspect skin for dryness, fleas, or small bumps',
      'Verify microchip registration and collar ID tags are up to date'
    ]
  },
  {
    id: 'tip-6',
    species: 'All Pets',
    topic: 'Emergency Readiness',
    title: 'Pet First-Aid & Vet Contact Kit',
    summary: 'Keeping records and essentials in one place saves critical minutes during urgent situations.',
    checklist: [
      'Store your primary clinic and nearest 24/7 emergency vet numbers',
      'Keep sterile gauze, saline eyewash, digital thermometer, and styptic powder',
      'Export or print vaccination certificates before boarding or travel'
    ]
  }
];

let state = { currentPage: 'home', user: null, ...emptyData() };
let accountContext = '';
let revision = 0, committed = emptyData(), saving = false, authBusy = false, booting = true;
let filters = { tipSpecies: 'All', tipSearch: '', aptStatus: 'All', aptPet: 'All', recPet: 'All', recCategory: 'All' };
const privatePages = ['dashboard','pets','appointments','records','profile'];
let nextPage = 'dashboard';

const LOCAL_INITIAL = {"admin":{"name":"Mritiika Dey","email":"mrittikadey07@gmail.com","salt":"c6f238a64583dc8a44f17c3eb04f38424b777e0a0dbdb37995c9e298bb4d821e","digest":"8dc634ba066440d2235bb036e1beaebd943d3beb01a931093ef1acc8869e9494","role":"admin","data":{"pets":[{"id":"pet-1","name":"Barnaby","species":"Dog","breed":"Golden Retriever","age":"3 yrs","weight":"29.4 kg","microchip":"985-112-004819","notes":"Loves morning trail walks; sensitive to chicken-based treats."},{"id":"pet-2","name":"Mochi","species":"Cat","breed":"Scottish Fold","age":"2 yrs","weight":"4.3 kg","microchip":"985-112-009342","notes":"Indoor cat; annual joint & dental check recommended."},{"id":"pet-3","name":"Pip","species":"Bird","breed":"Cockatiel","age":"1.5 yrs","weight":"0.09 kg","microchip":"RING-4421","notes":"Enjoys millet sprays and morning whistling sessions."},{"id":"pet-4","name":"Clover","species":"Rabbit","breed":"Holland Lop","age":"2.5 yrs","weight":"1.8 kg","microchip":"985-112-007710","notes":"Unlimited timothy hay; check molar wear every 6 months."}],"appointments":[{"id":"apt-1","petId":"pet-1","title":"Annual Wellness & Booster Exam","vet":"Dr. Clara Morales","clinic":"Greenwood Veterinary Clinic","date":"2026-12-18","time":"10:30","status":"Upcoming","notes":"Bring fecal sample and current heartworm chew box."},{"id":"apt-2","petId":"pet-2","title":"Dental Tartar Evaluation","vet":"Dr. Julian Park","clinic":"Harbor Feline Care","date":"2026-12-27","time":"14:15","status":"Upcoming","notes":"Fasting 4 hours prior to visit."},{"id":"apt-3","petId":"pet-4","title":"RHDV2 Vaccination & Nail Trim","vet":"Dr. Clara Morales","clinic":"Exotic & Small Mammal Wing","date":"2026-11-14","time":"09:45","status":"Completed","notes":"Healthy weight and clean ears."}],"records":[{"id":"rec-1","petId":"pet-1","category":"Vaccination","title":"Rabies & DHPP Booster","date":"2026-01-15","nextDue":"2027-01-15","vet":"Dr. Clara Morales","notes":"No post-vaccine lethargy observed."},{"id":"rec-2","petId":"pet-1","category":"Medication","title":"Simparica Trio (Monthly Preventative)","date":"2026-12-01","nextDue":"2027-01-01","vet":"Dr. Clara Morales","notes":"Administered with breakfast."},{"id":"rec-3","petId":"pet-2","category":"Checkup","title":"Feline FVRCP & Blood Panel","date":"2026-09-20","nextDue":"2027-09-20","vet":"Dr. Julian Park","notes":"All kidney and thyroid markers well within normal range."},{"id":"rec-4","petId":"pet-3","category":"Weight & Nutrition","title":"Avian Beak & Feather Wellness Check","date":"2026-10-12","nextDue":"2027-04-12","vet":"Dr. Elena Rostova","notes":"Transitioned 70% diet to Harrison’s pellet blend."},{"id":"rec-5","petId":"pet-4","category":"Vaccination","title":"RHDV2 Annual Vaccine","date":"2026-11-14","nextDue":"2027-11-14","vet":"Dr. Clara Morales","notes":"Booster logged; next dose in 12 months."}]},"revision":0},"owners":[]};
/* HTML-only demonstration storage. Not a security boundary or shared database. */
const LOCAL_KEY = 'petcare.html-demo.v1';
let localPrincipal = null;
function localError(status, message) { const error = new Error(message); error.status = status; throw error; }
function hex(bytes) { return Array.from(bytes, b => b.toString(16).padStart(2,'0')).join(''); }
async function localHash(password, salt) {
  if (!globalThis.crypto?.subtle) localError(503, 'Password processing is unavailable. Open index.html in a current Edge or Chrome browser.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bytes = Uint8Array.from(salt.match(/../g), x => parseInt(x,16));
  return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2', salt:bytes, iterations:600000, hash:'SHA-256'}, key, 256)));
}
function localRead() {
  let raw;
  try { raw = localStorage.getItem(LOCAL_KEY); } catch (_) { localError(503,'Browser storage is blocked. Open the extracted index.html in a normal Edge or Chrome window and allow local storage.'); }
  if (raw === null) {
    const initial = structuredClone(LOCAL_INITIAL);
    localWrite(initial);
    return initial;
  }
  try { const data = JSON.parse(raw); if (!data.admin || !Array.isArray(data.owners)) throw new Error(); return data; }
  catch (_) { localError(500,'Stored PetCare data is unreadable. Back up the browser data before clearing it.'); }
}
function localWrite(db) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(db)); } catch (_) { localError(507,'Could not save to browser storage. Check storage permissions and available space.'); }
}
function localUser(a) { return {name:a.name,email:a.email,role:a.role}; }
function localSnapshot(a) { return {data:structuredClone(a.data),revision:a.revision}; }
function localAccount(db) { return localPrincipal?.role === 'admin' ? db.admin : db.owners.find(o => o.email === localPrincipal?.email); }
function localSignIn(a) { localPrincipal = localUser(a); return {user:localUser(a),...localSnapshot(a)}; }
function validLocalEmail(s) { return typeof s === 'string' && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }
function validLocalName(s) { return typeof s === 'string' && s.trim().length > 0 && s.trim().length <= 100; }
async function api(path, body) {
  let db = localRead();
  if (path === 'session') { const a = localAccount(db); return a ? {user:localUser(a),...localSnapshot(a)} : {user:null}; }
  if (path === 'login') {
    const email = String(body.email || '').trim().toLowerCase();
    const a = body.role === 'admin' ? db.admin : body.role === 'owner' ? db.owners.find(o => o.email === email) : null;
    if (!a || a.email !== email || typeof body.password !== 'string' || body.password.length > 256 || await localHash(body.password,a.salt) !== a.digest) localError(401,'Incorrect email or password for this account type.');
    db = localRead();
    const fresh = a.role === 'admin' ? db.admin : db.owners.find(o => o.email === email);
    if (!fresh || fresh.digest !== a.digest) localError(401,'Account changed. Please try again.');
    return localSignIn(fresh);
  }
  if (path === 'register') {
    if (localPrincipal) localError(409,'Log out before registering a new account.');
    const email = String(body.email || '').trim().toLowerCase(), name = body.name, password = body.password;
    if (!validLocalName(name)) localError(400,'Enter a name of 1–100 characters.');
    if (!validLocalEmail(email)) localError(400,'Enter a valid email address.');
    if (typeof password !== 'string' || password.length < 12 || password.length > 256) localError(400,'Password must contain 12–256 characters.');
    if (email === db.admin.email || db.owners.some(o => o.email === email)) localError(409,'This email cannot be registered. Use the login option.');
    const salt = hex(crypto.getRandomValues(new Uint8Array(32)));
    const digest = await localHash(password,salt);
    db = localRead();
    if (email === db.admin.email || db.owners.some(o => o.email === email)) localError(409,'This email cannot be registered. Use the login option.');
    const a = {name:name.trim(),email,role:'owner',salt,digest,created:new Date().toISOString(),data:emptyData(),revision:0};
    db.owners.push(a); localWrite(db); return localSignIn(a);
  }
  const a = localAccount(db);
  if (!a) localError(401,'Please sign in.');
  if (path === 'logout') { localPrincipal = null; return {ok:true}; }
  if (path === 'data') {
    if (body === undefined) return localSnapshot(a);
    if (a.revision !== body.revision) localError(409,'Data changed in another tab. Reloaded latest records; please retry.');
    if (!body.data || !['pets','appointments','records'].every(k => Array.isArray(body.data[k]))) localError(400,'Invalid record data.');
    a.data = structuredClone(body.data); a.revision++; localWrite(db); return localSnapshot(a);
  }
  if (path === 'profile') {
    if (a.role !== 'owner') localError(403,'Pet owner access required.');
    if (!validLocalName(body.name)) localError(400,'Enter a name of 1–100 characters.');
    a.name = body.name.trim(); localWrite(db); localPrincipal = localUser(a); return {user:localUser(a)};
  }
  if (path === 'owners') {
    if (a.role !== 'admin') localError(403,'Administrator access required.');
    return {owners:db.owners.slice().reverse().map(o => ({name:o.name,email:o.email,created:o.created,pets:o.data.pets.length,appointments:o.data.appointments.length,records:o.data.records.length}))};
  }
  localError(404,'Unknown operation.');
}
function adoptData(result) {
  if (result.context) accountContext = result.context;
  revision = result.revision;
  committed = structuredClone(result.data);
  Object.assign(state, structuredClone(committed));
}
function clearSession() {
  state = {currentPage:'home',user:null,...emptyData()};
  committed = emptyData(); revision = 0; accountContext = ''; 
  filters.aptPet = filters.recPet = 'All';
}
function canEdit() {
  if (!state.user) { openAuthModal(); return false; }
  if (saving || authBusy) { showToast('Please finish the current request first.'); return false; }
  return true;
}
async function saveState() {
  saving = true;
  try {
    adoptData(await api('data', { revision, data: {pets:state.pets,appointments:state.appointments,records:state.records} }));
    return true;
  } catch (error) {
    Object.assign(state, structuredClone(committed));
    if (error.status === 401) { clearSession(); closeModal(); }
    else if (error.status === 409) { try { adoptData(await api('data')); } catch (_) {} }
    renderApp(); showToast(error.message || 'Could not save. Please retry.');
    return false;
  } finally { saving = false; }
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function speciesEmoji(species) {
  const map = {
    Dog: '🐶',
    Cat: '🐱',
    Bird: '🦜',
    Rabbit: '🐰',
    Fish: '🐠',
    Reptile: '🐢',
    Other: '🐾'
  };
  return map[species] || '🐾';
}

function getPetById(id) {
  return state.pets.find(p => p.id === id) || { name: 'Unknown Pet', species: 'Other' };
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function uid(prefix) {
  return prefix + '-' + Math.random().toString(36).slice(2, 8);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>🐾</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

/* ==========================================================================
   NAVIGATION & HEADER RENDER
   ========================================================================== */
function navigate(page) {
  if (booting || saving || authBusy) return;
  if (privatePages.includes(page) && !state.user) { nextPage = page; openAuthModal('owner'); return; }
  state.currentPage = page;
  document.getElementById('navbar').classList.remove('mobile-open');
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('navbar').classList.toggle('mobile-open');
}

function renderNavbar() {
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === state.currentPage);
  });

  const navActions = document.getElementById('navActions');
  if (state.user) {
    const initials = state.user.name
      .split(' ')
      .map(s => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    navActions.innerHTML = `
      <div class="user-chip" title="${escapeHtml(state.user.email)}">
        <span class="user-avatar">${escapeHtml(initials)}</span>
        <span>${escapeHtml(state.user.name)}<small style="display:block;font-size:0.72rem;">${state.user.role === 'admin' ? 'Administrator' : 'Pet owner'}</small></span>
      </div>
      ${state.user.role === 'owner' ? '<button class="btn btn-secondary btn-sm" onclick="navigate(\'profile\')">My profile</button>' : '<button class="btn btn-secondary btn-sm" onclick="openOwnersModal()">Pet owners</button>'}
      <button class="btn btn-ghost btn-sm" onclick="logoutUser()">Log out</button>
    `;
  } else {
    navActions.innerHTML = `
      <button class="btn btn-ghost btn-sm" onclick="openAuthModal('admin')">Admin login</button>
      <button class="btn btn-ghost btn-sm" onclick="openAuthModal('owner')">Owner login</button>
      <button class="btn btn-primary btn-sm" onclick="openRegisterModal()">Register</button>
    `;
  }
}

/* ==========================================================================
   PAGE VIEWS
   ========================================================================== */
function renderHome() {
  const upcoming = state.appointments.filter(a => a.status === 'Upcoming').slice(0, 3);
  return `
    <section class="hero">
      <div>
        <span class="hero-eyebrow">All-in-One Companion Wellness</span>
        <h1>Thoughtful care for every paw, feather and whisker.</h1>
        <p>Keep track of vet appointments, vaccination schedules, weight milestones, and species-specific care guides in one calm, organized home.</p>
        <div class="hero-buttons">
          <button class="btn btn-white" onclick="state.user ? navigate('dashboard') : openRegisterModal()">${state.user ? 'Open Dashboard' : 'Register as a Pet Owner'}</button>
          <button class="btn btn-outline-white" onclick="navigate(state.user ? 'pets' : 'tips')">${state.user ? `Manage My Pets (${state.pets.length})` : 'Explore Care Tips'}</button>
        </div>
      </div>

      <div class="hero-preview-card">
        <div class="hero-preview-header">
          <strong>${state.user ? 'Upcoming Care Schedule' : 'Welcome to PetCare'}</strong>
          <span class="badge badge-green">${state.user ? `${upcoming.length} Scheduled` : 'Pet Wellness'}</span>
        </div>
        ${!state.user ? `
          <div class="hero-preview-item"><div><strong>🐾 Pet profiles</strong><div style="color:var(--text-muted);font-size:0.8rem;">Organize your companions' information.</div></div></div>
          <div class="hero-preview-item"><div><strong>📅 Vet appointments</strong><div style="color:var(--text-muted);font-size:0.8rem;">Plan checkups and upcoming visits.</div></div></div>
          <div class="hero-preview-item"><div><strong>🩺 Health records</strong><div style="color:var(--text-muted);font-size:0.8rem;">Track vaccinations and medications.</div></div></div>
        ` : upcoming.length ? upcoming.map(apt => {
          const pet = getPetById(apt.petId);
          return `
            <div class="hero-preview-item">
              <div>
                <div style="font-weight:700;">${speciesEmoji(pet.species)} ${escapeHtml(pet.name)} · ${escapeHtml(apt.title)}</div>
                <div style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(apt.vet)} · ${formatDate(apt.date)} at ${escapeHtml(apt.time)}</div>
              </div>
              <span class="badge badge-blue">Upcoming</span>
            </div>
          `;
        }).join('') : `<p style="color:var(--text-muted);font-size:0.9rem;">No upcoming appointments. Schedule one anytime.</p>`}
      </div>
    </section>

    <div class="page-header">
      <div>
        <h2 class="page-title" style="font-size:1.5rem;">Everything your companions need</h2>
        <p class="page-subtitle">Built for multi-pet households—dogs, cats, birds, rabbits, and exotic friends.</p>
      </div>
    </div>

    <div class="grid-3">
      <div class="card" style="cursor:pointer;" onclick="navigate('pets')">
        <div class="stat-icon" style="background:var(--primary-soft);margin-bottom:0.9rem;">🐶</div>
        <h3 style="margin-bottom:0.4rem;">Pet Profiles &amp; Bio</h3>
        <p style="color:var(--text-muted);font-size:0.9rem;">Store breed details, current weights, microchip IDs, dietary notes, and individual medical history.</p>
      </div>
      <div class="card" style="cursor:pointer;" onclick="navigate('appointments')">
        <div class="stat-icon" style="background:var(--info-soft);margin-bottom:0.9rem;">📅</div>
        <h3 style="margin-bottom:0.4rem;">Vet Appointments</h3>
        <p style="color:var(--text-muted);font-size:0.9rem;">Book checkups, groomings, and dental visits with prep checklists and one-click completion logging.</p>
      </div>
      <div class="card" style="cursor:pointer;" onclick="navigate('records')">
        <div class="stat-icon" style="background:var(--accent-soft);margin-bottom:0.9rem;">🩺</div>
        <h3 style="margin-bottom:0.4rem;">Health &amp; Vaccine Records</h3>
        <p style="color:var(--text-muted);font-size:0.9rem;">Track rabies, DHPP, FVRCP, RHDV2 boosters, monthly preventatives, and upcoming renewal dates.</p>
      </div>
    </div>
  `;
}

function renderDashboard() {
  const upcomingApts = state.appointments.filter(a => a.status === 'Upcoming');
  const sortedRecords = [...state.records].sort((a, b) => (a.nextDue || '9999').localeCompare(b.nextDue || '9999'));

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">${state.user ? `Welcome back, ${escapeHtml(state.user.name.split(' ')[0])}` : 'Care Dashboard'}</h1>
        <p class="page-subtitle">Overview of your companions, upcoming vet visits, and health renewals.</p>
      </div>
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
        <button class="btn btn-secondary" onclick="openPetModal()">+ Add Pet</button>
        <button class="btn btn-primary" onclick="openAppointmentModal()">+ Book Appointment</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:2rem;">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--primary-soft);">🐾</div>
        <div>
          <div class="stat-value">${state.pets.length}</div>
          <div class="stat-label">Registered Pets</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--info-soft);">📅</div>
        <div>
          <div class="stat-value">${upcomingApts.length}</div>
          <div class="stat-label">Upcoming Visits</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--accent-soft);">💉</div>
        <div>
          <div class="stat-value">${state.records.length}</div>
          <div class="stat-label">Health Records</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--warning-soft);">📚</div>
        <div>
          <div class="stat-value">${CARE_TIPS.length}</div>
          <div class="stat-label">Care Guides</div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h3 style="font-family:var(--font-display);font-size:1.2rem;">Upcoming Appointments</h3>
          <button class="btn btn-ghost btn-sm" onclick="navigate('appointments')">View all →</button>
        </div>
        ${upcomingApts.length ? upcomingApts.map(apt => {
          const pet = getPetById(apt.petId);
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem 0;border-bottom:1px solid var(--border);gap:0.75rem;">
              <div>
                <div style="font-weight:700;">${speciesEmoji(pet.species)} ${escapeHtml(pet.name)} — ${escapeHtml(apt.title)}</div>
                <div style="font-size:0.83rem;color:var(--text-muted);">${formatDate(apt.date)} at ${escapeHtml(apt.time)} · ${escapeHtml(apt.vet)}</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="toggleAppointmentStatus('${apt.id}')">Mark Done</button>
            </div>
          `;
        }).join('') : `<p style="color:var(--text-muted);font-size:0.92rem;">No upcoming visits scheduled.</p>`}
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h3 style="font-family:var(--font-display);font-size:1.2rem;">Next Health &amp; Booster Due Dates</h3>
          <button class="btn btn-ghost btn-sm" onclick="navigate('records')">Records →</button>
        </div>
        ${sortedRecords.slice(0, 4).map(rec => {
          const pet = getPetById(rec.petId);
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem 0;border-bottom:1px solid var(--border);gap:0.75rem;">
              <div>
                <div style="font-weight:700;">${speciesEmoji(pet.species)} ${escapeHtml(rec.title)}</div>
                <div style="font-size:0.83rem;color:var(--text-muted);">${escapeHtml(pet.name)} · ${escapeHtml(rec.category)}</div>
              </div>
              <span class="badge badge-amber">Due ${formatDate(rec.nextDue)}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderPets() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">My Pets</h1>
        <p class="page-subtitle">Profiles, weights, microchip IDs, and individual care notes.</p>
      </div>
      <button class="btn btn-primary" onclick="openPetModal()">+ Add New Pet</button>
    </div>

    ${state.pets.length ? `
      <div class="grid-2">
        ${state.pets.map(pet => {
          const aptCount = state.appointments.filter(a => a.petId === pet.id && a.status === 'Upcoming').length;
          const recCount = state.records.filter(r => r.petId === pet.id).length;
          return `
            <div class="card">
              <div class="pet-card-top">
                <div style="display:flex;gap:0.9rem;align-items:center;">
                  <div class="pet-avatar">${speciesEmoji(pet.species)}</div>
                  <div>
                    <h3 style="font-family:var(--font-display);font-size:1.3rem;">${escapeHtml(pet.name)}</h3>
                    <div style="color:var(--text-muted);font-size:0.88rem;">${escapeHtml(pet.breed)} · ${escapeHtml(pet.species)}</div>
                  </div>
                </div>
                <span class="badge badge-green">${recCount} records</span>
              </div>

              <div class="pet-meta-grid">
                <div>
                  <span class="pet-meta-label">Age</span>
                  <span class="pet-meta-val">${escapeHtml(pet.age || '—')}</span>
                </div>
                <div>
                  <span class="pet-meta-label">Weight</span>
                  <span class="pet-meta-val">${escapeHtml(pet.weight || '—')}</span>
                </div>
                <div>
                  <span class="pet-meta-label">Microchip / ID</span>
                  <span class="pet-meta-val">${escapeHtml(pet.microchip || '—')}</span>
                </div>
              </div>

              <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1rem;">
                ${escapeHtml(pet.notes || 'No special care notes added yet.')}
              </p>

              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;padding-top:0.85rem;border-top:1px solid var(--border);">
                <span style="font-size:0.82rem;color:var(--text-muted);">${aptCount} upcoming visit(s)</span>
                <div style="display:flex;gap:0.45rem;">
                  <button class="btn btn-secondary btn-sm" onclick="openAppointmentModal('${pet.id}')">+ Visit</button>
                  <button class="btn btn-secondary btn-sm" onclick="openPetModal('${pet.id}')">Edit</button>
                  <button class="btn btn-danger btn-sm" onclick="deletePet('${pet.id}')">Remove</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="empty-state">
        <div class="empty-state-icon">🐾</div>
        <h3>No pets added yet</h3>
        <p style="margin:0.4rem 0 1.2rem;">Add your first dog, cat, bird, or small companion to start tracking their health.</p>
        <button class="btn btn-primary" onclick="openPetModal()">+ Add Your First Pet</button>
      </div>
    `}
  `;
}

function renderAppointments() {
  const filtered = state.appointments.filter(a => {
    const matchStatus = filters.aptStatus === 'All' || a.status === filters.aptStatus;
    const matchPet = filters.aptPet === 'All' || a.petId === filters.aptPet;
    return matchStatus && matchPet;
  });

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Appointments</h1>
        <p class="page-subtitle">Schedule veterinary checkups, vaccinations, and grooming sessions.</p>
      </div>
      <button class="btn btn-primary" onclick="openAppointmentModal()">+ Book Appointment</button>
    </div>

    <div class="filter-bar">
      <select class="select" onchange="filters.aptStatus = this.value; renderApp();">
        <option value="All" ${filters.aptStatus === 'All' ? 'selected' : ''}>All Statuses</option>
        <option value="Upcoming" ${filters.aptStatus === 'Upcoming' ? 'selected' : ''}>Upcoming</option>
        <option value="Completed" ${filters.aptStatus === 'Completed' ? 'selected' : ''}>Completed</option>
        <option value="Cancelled" ${filters.aptStatus === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
      </select>

      <select class="select" onchange="filters.aptPet = this.value; renderApp();">
        <option value="All">All Pets</option>
        ${state.pets.map(p => `<option value="${p.id}" ${filters.aptPet === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
      </select>
    </div>

    ${filtered.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pet</th>
              <th>Visit Reason</th>
              <th>Vet &amp; Clinic</th>
              <th>Date &amp; Time</th>
              <th>Status</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(apt => {
              const pet = getPetById(apt.petId);
              const badgeClass = apt.status === 'Upcoming' ? 'badge-blue' : apt.status === 'Completed' ? 'badge-green' : 'badge-gray';
              return `
                <tr>
                  <td><strong>${speciesEmoji(pet.species)} ${escapeHtml(pet.name)}</strong></td>
                  <td>
                    <div style="font-weight:600;">${escapeHtml(apt.title)}</div>
                    ${apt.notes ? `<div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(apt.notes)}</div>` : ''}
                  </td>
                  <td>
                    <div>${escapeHtml(apt.vet)}</div>
                    <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(apt.clinic || '')}</div>
                  </td>
                  <td>${formatDate(apt.date)} · ${escapeHtml(apt.time)}</td>
                  <td><span class="badge ${badgeClass}">${escapeHtml(apt.status)}</span></td>
                  <td style="text-align:right;white-space:nowrap;">
                    ${apt.status === 'Upcoming' ? `<button class="btn btn-secondary btn-sm" onclick="toggleAppointmentStatus('${apt.id}')">Complete</button>` : ''}
                    <button class="btn btn-ghost btn-sm" onclick="openAppointmentModal(null, '${apt.id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteAppointment('${apt.id}')">Delete</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="empty-state">
        <div class="empty-state-icon">📅</div>
        <h3>No matching appointments</h3>
        <p style="margin-top:0.35rem;">Adjust your filters or book a new vet visit.</p>
      </div>
    `}
  `;
}

function renderRecords() {
  const filtered = state.records.filter(r => {
    const matchPet = filters.recPet === 'All' || r.petId === filters.recPet;
    const matchCat = filters.recCategory === 'All' || r.category === filters.recCategory;
    return matchPet && matchCat;
  });

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Health Records</h1>
        <p class="page-subtitle">Digital immunization log, prescriptions, and wellness check history.</p>
      </div>
      <button class="btn btn-primary" onclick="openRecordModal()">+ Add Health Record</button>
    </div>

    <div class="filter-bar">
      <select class="select" onchange="filters.recPet = this.value; renderApp();">
        <option value="All">All Pets</option>
        ${state.pets.map(p => `<option value="${p.id}" ${filters.recPet === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
      </select>

      <select class="select" onchange="filters.recCategory = this.value; renderApp();">
        <option value="All" ${filters.recCategory === 'All' ? 'selected' : ''}>All Categories</option>
        <option value="Vaccination" ${filters.recCategory === 'Vaccination' ? 'selected' : ''}>Vaccination</option>
        <option value="Medication" ${filters.recCategory === 'Medication' ? 'selected' : ''}>Medication</option>
        <option value="Checkup" ${filters.recCategory === 'Checkup' ? 'selected' : ''}>Checkup</option>
        <option value="Weight & Nutrition" ${filters.recCategory === 'Weight & Nutrition' ? 'selected' : ''}>Weight &amp; Nutrition</option>
      </select>
    </div>

    ${filtered.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pet</th>
              <th>Category</th>
              <th>Record / Treatment</th>
              <th>Date Given</th>
              <th>Next Due</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(rec => {
              const pet = getPetById(rec.petId);
              return `
                <tr>
                  <td><strong>${speciesEmoji(pet.species)} ${escapeHtml(pet.name)}</strong></td>
                  <td><span class="badge badge-orange">${escapeHtml(rec.category)}</span></td>
                  <td>
                    <div style="font-weight:600;">${escapeHtml(rec.title)}</div>
                    <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(rec.vet || '')}${rec.notes ? ' — ' + escapeHtml(rec.notes) : ''}</div>
                  </td>
                  <td>${formatDate(rec.date)}</td>
                  <td>${rec.nextDue ? `<span class="badge badge-amber">${formatDate(rec.nextDue)}</span>` : '—'}</td>
                  <td style="text-align:right;white-space:nowrap;">
                    <button class="btn btn-ghost btn-sm" onclick="openRecordModal('${rec.id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteRecord('${rec.id}')">Delete</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="empty-state">
        <div class="empty-state-icon">🩺</div>
        <h3>No health records found</h3>
        <p style="margin-top:0.35rem;">Add vaccinations, medications, or checkup notes to build a medical history.</p>
      </div>
    `}
  `;
}

function renderCareTips() {
  const filtered = CARE_TIPS.filter(tip => {
    const matchSpecies = filters.tipSpecies === 'All' || tip.species === filters.tipSpecies;
    const q = filters.tipSearch.trim().toLowerCase();
    const matchQuery = !q ||
      tip.title.toLowerCase().includes(q) ||
      tip.summary.toLowerCase().includes(q) ||
      tip.topic.toLowerCase().includes(q);
    return matchSpecies && matchQuery;
  });

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Care Tips &amp; Guides</h1>
        <p class="page-subtitle">Practical daily wellness checklists for paws, feathers, and whiskers.</p>
      </div>
    </div>

    <div class="filter-bar">
      <input
        type="text"
        class="input"
        placeholder="Search nutrition, dental, air quality..."
        value="${escapeHtml(filters.tipSearch)}"
        oninput="filters.tipSearch = this.value; renderApp();"
      />
      <select class="select" onchange="filters.tipSpecies = this.value; renderApp();">
        <option value="All" ${filters.tipSpecies === 'All' ? 'selected' : ''}>All Species</option>
        <option value="Dog" ${filters.tipSpecies === 'Dog' ? 'selected' : ''}>Dog</option>
        <option value="Cat" ${filters.tipSpecies === 'Cat' ? 'selected' : ''}>Cat</option>
        <option value="Bird" ${filters.tipSpecies === 'Bird' ? 'selected' : ''}>Bird</option>
        <option value="Rabbit" ${filters.tipSpecies === 'Rabbit' ? 'selected' : ''}>Rabbit</option>
        <option value="All Pets" ${filters.tipSpecies === 'All Pets' ? 'selected' : ''}>General / All Pets</option>
      </select>
    </div>

    <div class="grid-3">
      ${filtered.map(tip => `
        <div class="card tip-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
              <span class="badge badge-green">${speciesEmoji(tip.species)} ${escapeHtml(tip.species)}</span>
              <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">${escapeHtml(tip.topic)}</span>
            </div>
            <h3 style="font-family:var(--font-display);font-size:1.18rem;margin-bottom:0.45rem;">${escapeHtml(tip.title)}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);">${escapeHtml(tip.summary)}</p>
            <ul class="tip-checklist">
              ${tip.checklist.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderApp() {
  if (!state.user && privatePages.includes(state.currentPage)) state.currentPage = 'home';
  renderNavbar();
  const root = document.getElementById('appRoot');
  switch (state.currentPage) {
    case 'dashboard':
      root.innerHTML = renderDashboard();
      break;
    case 'pets':
      root.innerHTML = renderPets();
      break;
    case 'appointments':
      root.innerHTML = renderAppointments();
      break;
    case 'records':
      root.innerHTML = renderRecords();
      break;
    case 'profile':
      root.innerHTML = state.user && state.user.role === 'owner' ? renderProfile() : renderDashboard();
      break;
    case 'tips':
      root.innerHTML = renderCareTips();
      break;
    case 'home':
    default:
      root.innerHTML = renderHome();
      break;
  }
}

/* ==========================================================================
   MODALS & CRUD ACTIONS
   ========================================================================== */
function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalBackdrop').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
}

function handleBackdropClick(e) {
  if (e.target.id === 'modalBackdrop') closeModal();
}

/* --- Pet Modal --- */
function openPetModal(petId = null) {
  if (!canEdit()) return;
  const pet = petId ? state.pets.find(p => p.id === petId) : null;
  const speciesOptions = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Fish', 'Reptile', 'Other'];
  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">${pet ? 'Edit Pet Profile' : 'Add a New Pet'}</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="savePet(event, '${pet ? pet.id : ''}')">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Pet Name *</label>
          <input class="input" name="name" required value="${escapeHtml(pet ? pet.name : '')}" placeholder="e.g., Barnaby" />
        </div>
        <div class="form-group">
          <label class="form-label">Species *</label>
          <select class="select" name="species">
            ${speciesOptions.map(s => `<option value="${s}" ${pet && pet.species === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Breed</label>
          <input class="input" name="breed" value="${escapeHtml(pet ? pet.breed : '')}" placeholder="e.g., Golden Retriever" />
        </div>
        <div class="form-group">
          <label class="form-label">Age</label>
          <input class="input" name="age" value="${escapeHtml(pet ? pet.age : '')}" placeholder="e.g., 3 yrs" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Weight</label>
          <input class="input" name="weight" value="${escapeHtml(pet ? pet.weight : '')}" placeholder="e.g., 28 kg" />
        </div>
        <div class="form-group">
          <label class="form-label">Microchip / Ring ID</label>
          <input class="input" name="microchip" value="${escapeHtml(pet ? pet.microchip : '')}" placeholder="Optional ID" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Care &amp; Dietary Notes</label>
        <textarea class="textarea" name="notes" rows="3" placeholder="Allergies, favorite toys, behavior notes...">${escapeHtml(pet ? pet.notes : '')}</textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">${pet ? 'Save Changes' : 'Add Pet'}</button>
      </div>
    </form>
  `);
}

async function savePet(e, petId) {
  e.preventDefault();
  if (!canEdit()) return;
  let message;
  const fd = new FormData(e.target);
  const data = {
    name: fd.get('name').trim(),
    species: fd.get('species'),
    breed: fd.get('breed').trim() || 'Mixed / Unknown',
    age: fd.get('age').trim(),
    weight: fd.get('weight').trim(),
    microchip: fd.get('microchip').trim(),
    notes: fd.get('notes').trim()
  };

  if (petId) {
    const idx = state.pets.findIndex(p => p.id === petId);
    if (idx !== -1) state.pets[idx] = { ...state.pets[idx], ...data };
    message = `Updated ${data.name}'s profile`;
  } else {
    state.pets.push({ id: uid('pet'), ...data });
    message = `Added ${data.name} to My Pets`;
  }
  if (!await saveState()) return;
  showToast(message);
  closeModal();
  renderApp();
}

async function deletePet(petId) {
  if (!canEdit()) return;
  const pet = getPetById(petId);
  state.pets = state.pets.filter(p => p.id !== petId);
  state.appointments = state.appointments.filter(a => a.petId !== petId);
  state.records = state.records.filter(r => r.petId !== petId);
  if (!await saveState()) return;
  renderApp();
  showToast(`Removed ${pet.name}`);
}

/* --- Appointment Modal --- */
function openAppointmentModal(preselectedPetId = null, aptId = null) {
  if (!canEdit()) return;
  if (!state.pets.length) {
    showToast('Please add a pet first before booking a visit');
    openPetModal();
    return;
  }
  const apt = aptId ? state.appointments.find(a => a.id === aptId) : null;
  const selectedPet = apt ? apt.petId : (preselectedPetId || state.pets[0].id);

  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">${apt ? 'Edit Appointment' : 'Book Vet Appointment'}</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveAppointment(event, '${apt ? apt.id : ''}')">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Select Pet *</label>
          <select class="select" name="petId">
            ${state.pets.map(p => `<option value="${p.id}" ${p.id === selectedPet ? 'selected' : ''}>${escapeHtml(p.name)} (${escapeHtml(p.species)})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="select" name="status">
            ${['Upcoming', 'Completed', 'Cancelled'].map(st => `<option value="${st}" ${apt && apt.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Visit Reason *</label>
        <input class="input" name="title" required value="${escapeHtml(apt ? apt.title : '')}" placeholder="e.g., Annual Checkup & Booster" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Veterinarian</label>
          <input class="input" name="vet" value="${escapeHtml(apt ? apt.vet : 'Dr. Clara Morales')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Clinic</label>
          <input class="input" name="clinic" value="${escapeHtml(apt ? apt.clinic : 'Greenwood Veterinary Clinic')}" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Date *</label>
          <input type="date" class="input" name="date" required value="${escapeHtml(apt ? apt.date : '2026-12-20')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Time *</label>
          <input type="time" class="input" name="time" required value="${escapeHtml(apt ? apt.time : '10:00')}" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Prep Notes</label>
        <textarea class="textarea" name="notes" rows="2" placeholder="Questions for the vet or fasting instructions...">${escapeHtml(apt ? apt.notes : '')}</textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">${apt ? 'Update Visit' : 'Confirm Booking'}</button>
      </div>
    </form>
  `);
}

async function saveAppointment(e, aptId) {
  e.preventDefault();
  if (!canEdit()) return;
  let message;
  const fd = new FormData(e.target);
  const data = {
    petId: fd.get('petId'),
    status: fd.get('status'),
    title: fd.get('title').trim(),
    vet: fd.get('vet').trim() || 'Assigned Veterinarian',
    clinic: fd.get('clinic').trim(),
    date: fd.get('date'),
    time: fd.get('time'),
    notes: fd.get('notes').trim()
  };

  if (aptId) {
    const idx = state.appointments.findIndex(a => a.id === aptId);
    if (idx !== -1) state.appointments[idx] = { ...state.appointments[idx], ...data };
    message = 'Appointment updated';
  } else {
    state.appointments.unshift({ id: uid('apt'), ...data });
    message = 'Appointment scheduled';
  }
  if (!await saveState()) return;
  showToast(message);
  closeModal();
  renderApp();
}

async function toggleAppointmentStatus(aptId) {
  if (!canEdit()) return;
  const apt = state.appointments.find(a => a.id === aptId);
  if (apt) {
    apt.status = 'Completed';
    if (!await saveState()) return;
    renderApp();
    showToast('Marked appointment as completed');
  }
}

async function deleteAppointment(aptId) {
  if (!canEdit()) return;
  state.appointments = state.appointments.filter(a => a.id !== aptId);
  if (!await saveState()) return;
  renderApp();
  showToast('Appointment deleted');
}

/* --- Health Record Modal --- */
function openRecordModal(recId = null) {
  if (!canEdit()) return;
  if (!state.pets.length) {
    showToast('Add a pet first before logging health records');
    openPetModal();
    return;
  }
  const rec = recId ? state.records.find(r => r.id === recId) : null;
  const categories = ['Vaccination', 'Medication', 'Checkup', 'Weight & Nutrition'];

  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">${rec ? 'Edit Health Record' : 'Log Health Record'}</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveRecord(event, '${rec ? rec.id : ''}')">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Pet *</label>
          <select class="select" name="petId">
            ${state.pets.map(p => `<option value="${p.id}" ${rec && rec.petId === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Category *</label>
          <select class="select" name="category">
            ${categories.map(c => `<option value="${c}" ${rec && rec.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Vaccine / Medication / Exam Title *</label>
        <input class="input" name="title" required value="${escapeHtml(rec ? rec.title : '')}" placeholder="e.g., Rabies 3-Year Booster" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Date Administered *</label>
          <input type="date" class="input" name="date" required value="${escapeHtml(rec ? rec.date : '2026-12-09')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Next Due Date</label>
          <input type="date" class="input" name="nextDue" value="${escapeHtml(rec ? rec.nextDue : '')}" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Veterinarian / Provider</label>
        <input class="input" name="vet" value="${escapeHtml(rec ? rec.vet : 'Dr. Clara Morales')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Clinical Notes</label>
        <textarea class="textarea" name="notes" rows="2" placeholder="Dosage, batch number, or observations...">${escapeHtml(rec ? rec.notes : '')}</textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">${rec ? 'Update Record' : 'Save Record'}</button>
      </div>
    </form>
  `);
}

async function saveRecord(e, recId) {
  e.preventDefault();
  if (!canEdit()) return;
  let message;
  const fd = new FormData(e.target);
  const data = {
    petId: fd.get('petId'),
    category: fd.get('category'),
    title: fd.get('title').trim(),
    date: fd.get('date'),
    nextDue: fd.get('nextDue'),
    vet: fd.get('vet').trim(),
    notes: fd.get('notes').trim()
  };

  if (recId) {
    const idx = state.records.findIndex(r => r.id === recId);
    if (idx !== -1) state.records[idx] = { ...state.records[idx], ...data };
    message = 'Health record updated';
  } else {
    state.records.unshift({ id: uid('rec'), ...data });
    message = 'Health record saved';
  }
  if (!await saveState()) return;
  showToast(message);
  closeModal();
  renderApp();
}

async function deleteRecord(recId) {
  if (!canEdit()) return;
  state.records = state.records.filter(r => r.id !== recId);
  if (!await saveState()) return;
  renderApp();
  showToast('Health record deleted');
}

/* --- Administrator and owner authentication --- */
function openAuthModal(role = 'admin') {
  if (booting || authBusy) return;
  if (state.user) { navigate('dashboard'); return; }
  const owner = role === 'owner';
  openModal(`
    <div class="modal-header"><h2 class="modal-title">${owner ? 'Pet owner login' : 'Administrator login'}</h2><button class="btn btn-ghost btn-sm" onclick="closeModal()" aria-label="Close">✕</button></div>
    <p class="auth-description">${owner ? 'Sign in to your own pet profiles, appointments and health records.' : 'Use your existing administrator email and website password.'}</p>
    <form onsubmit="submitAuth(event, '${role}')">
      <div class="form-group"><label class="form-label" for="loginEmail">Email address</label><input id="loginEmail" type="email" class="input" name="email" required maxlength="254" autocomplete="username" placeholder="you@example.com" /></div>
      <div class="form-group"><label class="form-label" for="loginPassword">Website password</label><input id="loginPassword" type="password" class="input" name="password" required maxlength="256" autocomplete="current-password" placeholder="Your password" /></div>
      <p id="authError" class="auth-error" style="color:#a12727;" role="alert"></p>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Log in</button></div>
    </form>
    ${owner ? '<p style="margin-top:1rem;">New to PetCare? <button class="btn btn-ghost btn-sm" onclick="openRegisterModal()">Register here</button></p>' : ''}`);
}
function openRegisterModal() {
  if (booting || authBusy || state.user) return;
  openModal(`
    <div class="modal-header"><h2 class="modal-title">Create pet owner profile</h2><button class="btn btn-ghost btn-sm" onclick="closeModal()" aria-label="Close">✕</button></div>
    <p class="auth-description">Create a local demo account to manage your pets and their care. Use a separate demo password, not your email password. Accounts are saved in this browser only.</p>
    <form onsubmit="submitAuth(event, 'register')">
      <div class="form-group"><label class="form-label" for="ownerName">Full name</label><input id="ownerName" class="input" name="name" required maxlength="100" autocomplete="name" placeholder="Your name" /></div>
      <div class="form-group"><label class="form-label" for="ownerEmail">Email address</label><input id="ownerEmail" class="input" name="email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com" /></div>
      <div class="form-group"><label class="form-label" for="ownerPassword">Create password (12+ characters)</label><input id="ownerPassword" class="input" name="password" type="password" required minlength="12" maxlength="256" autocomplete="new-password" /></div>
      <div class="form-group"><label class="form-label" for="confirmPassword">Confirm password</label><input id="confirmPassword" class="input" name="confirm" type="password" required minlength="12" maxlength="256" autocomplete="new-password" /></div>
      <p id="authError" style="color:#a12727;" role="alert"></p>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Create account</button></div>
    </form>
    <p style="margin-top:1rem;">Already registered? <button class="btn btn-ghost btn-sm" onclick="openAuthModal('owner')">Owner login</button></p>`);
}
async function submitAuth(e, role) {
  e.preventDefault();
  if (authBusy) return;
  const form = e.target, fd = new FormData(form), submit = form.querySelector('[type=submit]');
  const registering = role === 'register';
  if (registering && fd.get('password') !== fd.get('confirm')) { document.getElementById('authError').textContent = 'Passwords do not match.'; return; }
  authBusy = true;
  submit.disabled = true; submit.textContent = registering ? 'Creating account…' : 'Signing in…';
  try {
    const result = await api(registering ? 'register' : 'login', {email:fd.get('email'),password:fd.get('password'), ...(registering ? {name:fd.get('name')} : {role})});
    clearSession(); state.user = result.user; adoptData(result); state.currentPage = registering ? 'profile' : nextPage; nextPage = 'dashboard';
    if (state.currentPage === 'profile' && state.user.role !== 'owner') state.currentPage = 'dashboard';
    closeModal(); document.getElementById('navbar').classList.remove('mobile-open'); renderApp(); showToast(registering ? 'Your pet owner profile is ready.' : 'Signed in successfully.');
  } catch (error) { const el = document.getElementById('authError'); if (el) el.textContent = error.message || 'Could not sign in. Check browser storage permissions.'; }
  finally { authBusy = false; submit.disabled = false; submit.textContent = registering ? 'Create account' : 'Log in'; form.elements.password.value = ''; if (registering) form.elements.confirm.value = ''; }
}
function renderProfile() {
  return `<div class="page-header"><div><h1 class="page-title">My pet owner profile</h1><p class="page-subtitle">Manage your personal account and get started with your pets.</p></div></div>
    <div class="grid-2"><div class="card"><h3 style="margin-bottom:1rem;">Account details</h3><form onsubmit="saveProfile(event)">
      <div class="form-group"><label class="form-label" for="profileName">Full name</label><input id="profileName" name="name" class="input" required maxlength="100" value="${escapeHtml(state.user.name)}" /></div>
      <div class="form-group"><label class="form-label" for="profileEmail">Email address (login)</label><input id="profileEmail" class="input" type="email" readonly value="${escapeHtml(state.user.email)}" /></div>
      <p id="profileError" role="alert" style="color:#a12727;"></p><button class="btn btn-primary" type="submit">Save profile</button></form></div>
      <div class="card"><h3 style="margin-bottom:1rem;">Your companions</h3><p style="margin-bottom:1rem;">You have ${state.pets.length} registered pet(s). Add a pet to start tracking their care.</p><button class="btn btn-primary" onclick="navigate('pets')">Manage my pets</button></div></div>`;
}
async function saveProfile(e) {
  e.preventDefault(); if (!canEdit() || state.user.role !== 'owner') return;
  authBusy = true;
  const form = e.target, button = form.querySelector('[type=submit]'); button.disabled = true;
  try { const result = await api('profile',{name:new FormData(form).get('name')}); state.user = result.user; renderApp(); showToast('Profile updated.'); }
  catch(error) { if (error.status === 401) {clearSession(); renderApp(); showToast(error.message);} else {document.getElementById('profileError').textContent = error.message;} }
  finally {authBusy = false; button.disabled = false;}
}
async function openOwnersModal() {
  if (!state.user || state.user.role !== 'admin' || saving || authBusy) return;
  authBusy = true;
  try {
    const result = await api('owners');
    openModal(`<div class="modal-header"><h2 class="modal-title">Registered pet owners (${result.owners.length})</h2><button class="btn btn-ghost btn-sm" onclick="closeModal()" aria-label="Close">✕</button></div>
      <p style="margin-bottom:1rem;">View registered owner profiles and activity counts. Each owner's detailed care records remain separate.</p>
      ${result.owners.length ? result.owners.map(owner => `<div class="card" style="margin-bottom:0.7rem;overflow-wrap:anywhere;"><strong>${escapeHtml(owner.name)}</strong><div>${escapeHtml(owner.email)}</div><p style="color:var(--text-muted);font-size:0.85rem;">Joined ${formatDate(owner.created.slice(0,10))} · ${owner.pets} pets · ${owner.appointments} appointments · ${owner.records} health records</p></div>`).join('') : '<p>No pet owners have registered yet.</p>'}`);
  } catch(error) {if (error.status === 401) {clearSession(); renderApp();} showToast(error.message);}
  finally {authBusy = false;}
}
async function logoutUser() {
  if (saving || authBusy) return;
  authBusy = true;
  try { await api('logout', {}); clearSession(); closeModal(); renderApp(); showToast('Logged out.'); }
  catch (error) { if (error.status === 401) {clearSession(); closeModal(); renderApp();} else showToast('Could not log out. Please retry.'); }
  finally { authBusy = false; }
}
async function boot() {
  renderApp();
  try {
    const result = await api('session');
    if (result.user) { state.user = result.user; adoptData(result); }
  } catch (error) { showToast(error.message || 'Browser storage is unavailable.'); }
  finally { booting = false; renderApp(); }
}
boot();
