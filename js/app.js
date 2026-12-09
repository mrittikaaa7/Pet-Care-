/* ==========================================================================
   STATE & PERSISTENCE (Standalone LocalStorage Backend)
   ========================================================================== */
const STORAGE_KEY = 'petcare_standalone_v1';

const DEFAULT_STATE = {
  currentPage: 'home',
  user: {
    name: 'Maya Lin',
    email: 'maya@petcare.local',
    clinic: 'Greenwood Veterinary Clinic'
  },
  pets: [
    {
      id: 'pet-1',
      name: 'Barnaby',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: '3 yrs',
      weight: '29.4 kg',
      microchip: '985-112-004819',
      notes: 'Loves morning trail walks; sensitive to chicken-based treats.'
    },
    {
      id: 'pet-2',
      name: 'Mochi',
      species: 'Cat',
      breed: 'Scottish Fold',
      age: '2 yrs',
      weight: '4.3 kg',
      microchip: '985-112-009342',
      notes: 'Indoor cat; annual joint & dental check recommended.'
    },
    {
      id: 'pet-3',
      name: 'Pip',
      species: 'Bird',
      breed: 'Cockatiel',
      age: '1.5 yrs',
      weight: '0.09 kg',
      microchip: 'RING-4421',
      notes: 'Enjoys millet sprays and morning whistling sessions.'
    },
    {
      id: 'pet-4',
      name: 'Clover',
      species: 'Rabbit',
      breed: 'Holland Lop',
      age: '2.5 yrs',
      weight: '1.8 kg',
      microchip: '985-112-007710',
      notes: 'Unlimited timothy hay; check molar wear every 6 months.'
    }
  ],
  appointments: [
    {
      id: 'apt-1',
      petId: 'pet-1',
      title: 'Annual Wellness & Booster Exam',
      vet: 'Dr. Clara Morales',
      clinic: 'Greenwood Veterinary Clinic',
      date: '2026-12-18',
      time: '10:30',
      status: 'Upcoming',
      notes: 'Bring fecal sample and current heartworm chew box.'
    },
    {
      id: 'apt-2',
      petId: 'pet-2',
      title: 'Dental Tartar Evaluation',
      vet: 'Dr. Julian Park',
      clinic: 'Harbor Feline Care',
      date: '2026-12-27',
      time: '14:15',
      status: 'Upcoming',
      notes: 'Fasting 4 hours prior to visit.'
    },
    {
      id: 'apt-3',
      petId: 'pet-4',
      title: 'RHDV2 Vaccination & Nail Trim',
      vet: 'Dr. Clara Morales',
      clinic: 'Exotic & Small Mammal Wing',
      date: '2026-11-14',
      time: '09:45',
      status: 'Completed',
      notes: 'Healthy weight and clean ears.'
    }
  ],
  records: [
    {
      id: 'rec-1',
      petId: 'pet-1',
      category: 'Vaccination',
      title: 'Rabies & DHPP Booster',
      date: '2026-01-15',
      nextDue: '2027-01-15',
      vet: 'Dr. Clara Morales',
      notes: 'No post-vaccine lethargy observed.'
    },
    {
      id: 'rec-2',
      petId: 'pet-1',
      category: 'Medication',
      title: 'Simparica Trio (Monthly Preventative)',
      date: '2026-12-01',
      nextDue: '2027-01-01',
      vet: 'Dr. Clara Morales',
      notes: 'Administered with breakfast.'
    },
    {
      id: 'rec-3',
      petId: 'pet-2',
      category: 'Checkup',
      title: 'Feline FVRCP & Blood Panel',
      date: '2026-09-20',
      nextDue: '2027-09-20',
      vet: 'Dr. Julian Park',
      notes: 'All kidney and thyroid markers well within normal range.'
    },
    {
      id: 'rec-4',
      petId: 'pet-3',
      category: 'Weight & Nutrition',
      title: 'Avian Beak & Feather Wellness Check',
      date: '2026-10-12',
      nextDue: '2027-04-12',
      vet: 'Dr. Elena Rostova',
      notes: 'Transitioned 70% diet to Harrison’s pellet blend.'
    },
    {
      id: 'rec-5',
      petId: 'pet-4',
      category: 'Vaccination',
      title: 'RHDV2 Annual Vaccine',
      date: '2026-11-14',
      nextDue: '2027-11-14',
      vet: 'Dr. Clara Morales',
      notes: 'Booster logged; next dose in 12 months.'
    }
  ]
};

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

let state = loadState();
let filters = {
  tipSpecies: 'All',
  tipSearch: '',
  aptStatus: 'All',
  aptPet: 'All',
  recPet: 'All',
  recCategory: 'All'
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not persist to localStorage:', e);
  }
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
  state.currentPage = page;
  saveState();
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
        <span>${escapeHtml(state.user.name)}</span>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="logoutUser()">Log out</button>
    `;
  } else {
    navActions.innerHTML = `
      <button class="btn btn-ghost btn-sm" onclick="openAuthModal('login')">Log in</button>
      <button class="btn btn-primary btn-sm" onclick="openAuthModal('signup')">Get started</button>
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
          <button class="btn btn-white" onclick="navigate('dashboard')">Open Dashboard</button>
          <button class="btn btn-outline-white" onclick="navigate('pets')">Manage My Pets (${state.pets.length})</button>
        </div>
      </div>

      <div class="hero-preview-card">
        <div class="hero-preview-header">
          <strong>Upcoming Care Schedule</strong>
          <span class="badge badge-green">${upcoming.length} Scheduled</span>
        </div>
        ${upcoming.length ? upcoming.map(apt => {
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

function savePet(e, petId) {
  e.preventDefault();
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
    showToast(`Updated ${data.name}'s profile`);
  } else {
    state.pets.push({ id: uid('pet'), ...data });
    showToast(`Added ${data.name} to My Pets`);
  }
  saveState();
  closeModal();
  renderApp();
}

function deletePet(petId) {
  const pet = getPetById(petId);
  state.pets = state.pets.filter(p => p.id !== petId);
  state.appointments = state.appointments.filter(a => a.petId !== petId);
  state.records = state.records.filter(r => r.petId !== petId);
  saveState();
  renderApp();
  showToast(`Removed ${pet.name}`);
}

/* --- Appointment Modal --- */
function openAppointmentModal(preselectedPetId = null, aptId = null) {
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

function saveAppointment(e, aptId) {
  e.preventDefault();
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
    showToast('Appointment updated');
  } else {
    state.appointments.unshift({ id: uid('apt'), ...data });
    showToast('Appointment scheduled');
  }
  saveState();
  closeModal();
  renderApp();
}

function toggleAppointmentStatus(aptId) {
  const apt = state.appointments.find(a => a.id === aptId);
  if (apt) {
    apt.status = 'Completed';
    saveState();
    renderApp();
    showToast('Marked appointment as completed');
  }
}

function deleteAppointment(aptId) {
  state.appointments = state.appointments.filter(a => a.id !== aptId);
  saveState();
  renderApp();
  showToast('Appointment deleted');
}

/* --- Health Record Modal --- */
function openRecordModal(recId = null) {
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

function saveRecord(e, recId) {
  e.preventDefault();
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
    showToast('Health record updated');
  } else {
    state.records.unshift({ id: uid('rec'), ...data });
    showToast('Health record saved');
  }
  saveState();
  closeModal();
  renderApp();
}

function deleteRecord(recId) {
  state.records = state.records.filter(r => r.id !== recId);
  saveState();
  renderApp();
  showToast('Health record deleted');
}

/* --- Auth Modal --- */
function openAuthModal(mode = 'login') {
  const isSignup = mode === 'signup';
  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">${isSignup ? 'Create Your PetCare Account' : 'Log In to PetCare'}</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitAuth(event, '${mode}')">
      ${isSignup ? `
        <div class="form-group">
          <label class="form-label">Full Name *</label>
          <input class="input" name="name" required placeholder="e.g., Alex Rivera" />
        </div>
      ` : ''}
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input type="email" class="input" name="email" required value="maya@petcare.local" />
      </div>
      <div class="form-group">
        <label class="form-label">Password *</label>
        <input type="password" class="input" name="password" required value="••••••••" />
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">${isSignup ? 'Get Started' : 'Log In'}</button>
      </div>
    </form>
  `);
}

function submitAuth(e, mode) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const email = fd.get('email').trim();
  const name = mode === 'signup'
    ? fd.get('name').trim()
    : (email.split('@')[0].replace(/[._]/g, ' ').replace(/\w/g, c => c.toUpperCase()) || 'Pet Parent');
  state.user = { name, email };
  saveState();
  closeModal();
  renderApp();
  showToast(`Signed in as ${name}`);
}

function logoutUser() {
  state.user = null;
  saveState();
  renderApp();
  showToast('Logged out');
}

// Boot immediately — never stuck on "Loading PetCare…"
renderApp();
  
