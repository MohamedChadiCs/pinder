/* ═══════════════════════════════════════════════════════════════
   Pinder – script.js
   made by chadi mohamed  
═══════════════════════════════════════════════════════════════ */
'use strict';

/* ═══════════════════════════════════════════════════════════════
   1. DATABASE LAYER  
═══════════════════════════════════════════════════════════════ */
const DB = {
  _get(key)      { try { return JSON.parse(localStorage.getItem('ph_'+key)) || []; } catch { return []; } },
  _set(key, val) { localStorage.setItem('ph_'+key, JSON.stringify(val)); },
  animals()      { return this._get('animals'); },
  users()        { return this._get('users');   },
  requests()     { return this._get('requests'); },
  donations()    { return this._get('donations'); },
  saveAnimals(v)   { this._set('animals',  v); },
  saveUsers(v)     { this._set('users',    v); },
  saveRequests(v)  { this._set('requests', v); },
  saveDonations(v) { this._set('donations',v); },
  nextId(arr)    { return arr.length ? Math.max(...arr.map(x=>x.id))+1 : 1; },
};

/* ═══════════════════════════════════════════════════════════════
   2. SEED DATA
═══════════════════════════════════════════════════════════════ */
const SEED_ANIMALS = [
  { id:1, name:'Luna', type:'Cat', breed:'Persian', gender:'Female', age:2, color:'White', weight:3.5, vaccinated:true, health:'Excellent', behavior:'Calm', goodWithKids:true, city:'Algiers', ownerName:'Fatima B.', ownerPhone:'+213 555 0101', ownerEmail:'fatima@email.com', description:'Luna is a gentle, affectionate Persian who loves quiet afternoons and gentle cuddles. She was found as a kitten and raised with love. She is litter-trained and will thrive in a calm household.', photoUrl:'', emoji:'🐱', featured:true, likes:['Sunny windowsills','Gentle pets','Wet food','Quiet naps'], dislikes:['Loud noises','Other pets','Being picked up suddenly'], createdAt:'2025-01-10' },
  { id:2, name:'Rex', type:'Dog', breed:'German Shepherd', gender:'Male', age:4, color:'Brown & Black', weight:32, vaccinated:true, health:'Good', behavior:'Playful', goodWithKids:true, city:'Oran', ownerName:'Karim M.', ownerPhone:'+213 555 0202', ownerEmail:'karim@email.com', description:'Rex is a loyal, energetic German Shepherd who was a family dog for 4 years. His owner is relocating abroad and cannot take him along. He is trained, obedient, and loves outdoor adventures.', photoUrl:'', emoji:'🐕', featured:true, likes:['Fetch','Long walks','Swimming','Playing with children'], dislikes:['Being left alone too long','Small apartments','Thunder'], createdAt:'2025-01-12' },
  { id:3, name:'Kiwi', type:'Bird', breed:'Budgerigar', gender:'Male', age:1, color:'Green & Yellow', weight:0.03, vaccinated:false, health:'Excellent', behavior:'Playful', goodWithKids:true, city:'Constantine', ownerName:'Sara H.', ownerPhone:'+213 555 0303', ownerEmail:'sara@email.com', description:'Kiwi is a cheerful little budgie who sings all day. He is learning to mimic words and loves mirrors and colorful toys. Perfect for someone who wants a joyful, low-maintenance companion.', photoUrl:'', emoji:'🦜', featured:true, likes:['Singing','Mirrors','Millet spray','New toys'], dislikes:['Drafty rooms','Cats nearby','Darkness'], createdAt:'2025-01-15' },
  { id:4, name:'Mochi', type:'Cat', breed:'Scottish Fold', gender:'Female', age:1, color:'Gray', weight:2.8, vaccinated:true, health:'Good', behavior:'Calm', goodWithKids:false, city:'Algiers', ownerName:'Nadia K.', ownerPhone:'+213 555 0404', ownerEmail:'nadia@email.com', description:'Mochi is a sweet, curious Scottish Fold who enjoys watching the world from windowsills. She is independent but affectionate on her own terms. Prefers a calm, adult-only household.', photoUrl:'', emoji:'🐈', featured:false, likes:['Watching birds','Warm blankets','Cat trees','Solo time'], dislikes:['Loud children','Sudden movements','Water'], createdAt:'2025-01-18' },
  { id:5, name:'Bruno', type:'Dog', breed:'Golden Retriever', gender:'Male', age:3, color:'Golden', weight:28, vaccinated:true, health:'Excellent', behavior:'Playful', goodWithKids:true, city:'Sétif', ownerName:'Ahmed T.', ownerPhone:'+213 555 0505', ownerEmail:'ahmed@email.com', description:'Bruno is pure sunshine — a happy, friendly Golden who loves absolutely everyone. He is house-trained, great with kids and other animals, and an absolute joy to be around every single day.', photoUrl:'', emoji:'🐶', featured:true, likes:['Playing fetch','Cuddles','Road trips','Other dogs','Water'], dislikes:['Being ignored','Staying indoors all day'], createdAt:'2025-02-01' },
  { id:6, name:'Pebble', type:'Rabbit', breed:'Holland Lop', gender:'Female', age:1, color:'White & Brown', weight:1.8, vaccinated:false, health:'Good', behavior:'Calm', goodWithKids:true, city:'Annaba', ownerName:'Lena S.', ownerPhone:'+213 555 0606', ownerEmail:'lena@email.com', description:'Pebble is an adorable lop-eared rabbit with the softest fur you have ever touched. She is litter-trained, gentle with children, and loves to binky around a safe room. Perfect starter pet.', photoUrl:'', emoji:'🐰', featured:false, likes:['Fresh hay','Binkying around','Gentle pets','Leafy greens'], dislikes:['Loud TVs','Being carried','Cold floors'], createdAt:'2025-02-05' },
  { id:7, name:'Shadow', type:'Cat', breed:'Domestic Shorthair', gender:'Male', age:5, color:'Black', weight:4.2, vaccinated:true, health:'Good', behavior:'Independent', goodWithKids:false, city:'Blida', ownerName:'Omar F.', ownerPhone:'+213 555 0707', ownerEmail:'omar@email.com', description:'Shadow is a mysterious, independent black cat who will choose you — not the other way around. Once he trusts you, the bond is unbreakable. He is quiet, clean, and low-maintenance.', photoUrl:'', emoji:'🐱', featured:false, likes:['High perches','Night exploration','Alone time','Dry food'], dislikes:['Strangers','Other animals','Being held'], createdAt:'2025-02-10' },
  { id:8, name:'Sunny', type:'Dog', breed:'Beagle', gender:'Female', age:2, color:'Tricolor', weight:11, vaccinated:true, health:'Excellent', behavior:'Playful', goodWithKids:true, city:'Tizi Ouzou', ownerName:'Yasmine B.', ownerPhone:'+213 555 0808', ownerEmail:'yasmine@email.com', description:'Sunny is a nose-first explorer with boundless energy. This Beagle loves sniffing everything, chasing scents in the garden, and getting belly rubs. Ideal for an active family with a yard.', photoUrl:'', emoji:'🐕', featured:false, likes:['Sniffing trails','Belly rubs','Car rides','Garden time'], dislikes:['Cats','Being on leash in small spaces','Boredom'], createdAt:'2025-02-14' },
];

const SEED_ADMIN = [
  { 
    id: 1, 
    name: 'Admin', 
    email: 'admin@pawhome.dz', 
    passwordHash: simpleHash('admin123'),
    phone: '+213 555 0000', 
    city: 'Sétif',
    role: 'admin', 
    createdAt: '2025-01-01'
  },
  { 
    id: 2, 
    name: 'User', 
    email: 'user@pawhome.dz', 
    passwordHash: simpleHash('user123'),
    phone: '+213 555 0001', 
    city: 'Sétif',
    role: 'user', 
    createdAt: '2025-01-01'
  }
];

const SEED_REQUESTS = [
  { 
    id: 1,
    userId: 1,
    animalId: 2,
    message: 'I am very interested in adopting Rex. I have a large yard and experience with dogs.',
    status: 'pending', // pending, accepted, rejected
    createdAt: '2025-02-20'
  },
  { 
    id: 2,
    userId: 2,
    animalId: 1,
    message: 'Luna seems like a perfect fit for my quiet apartment. I have owned cats before and can provide a loving home.',
    status: 'accepted', // pending, accepted, rejected
    createdAt: '2025-02-22'
  }
];

const SEED_DONATIONS = [
  { 
    id: 1,
    userId: 2,
    amount: 5000,
    message: 'Keep up the great work helping these animals find loving homes!',
    createdAt: '2025-03-01'
  },
  { 
    id: 2,
    userId: 1,
    amount: 10000,
    message: 'I would like to support your efforts in rescuing and caring for these animals.',
    createdAt: '2025-03-02'
  }
];

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) { h = Math.imul(31, h) + str.charCodeAt(i) | 0; }
  return Math.abs(h).toString(36);
}

function initDB() {
  if (!localStorage.getItem('ph_animals')) DB.saveAnimals([SEED_ANIMALS]);
  if (!localStorage.getItem('ph_users'))   DB.saveUsers([SEED_ADMIN]);
  if (!localStorage.getItem('ph_requests')) DB.saveRequests([SEED_REQUESTS]);
  if (!localStorage.getItem('ph_donations')) DB.saveDonations([SEED_DONATIONS]);
}

/* ═══════════════════════════════════════════════════════════════
   3. STATE
═══════════════════════════════════════════════════════════════ */
const State = {
  currentPage: 'home',
  user:        null,      // logged-in user object
  viewAnimal:  null,      // animal being viewed in profile
  swipe: {
    animals:   [],
    index:     0,
    liked:     [],
    skipped:   [],
    done:      false,
  },
  filters: {
    search: '', type: '', city: '', gender: '',
  },
};

const TYPE_EMOJI = { Cat:'🐱', Dog:'🐶', Bird:'🦜', Rabbit:'🐰',  Turtle:'🐢' , Hamster:'🐹', Reptile: '🦎', Fish: '🐟', Insect: '🐜', Mammal: '🐎'};

/* ═══════════════════════════════════════════════════════════════
   4. AUTH
═══════════════════════════════════════════════════════════════ */
const Auth = {
  load() {
    const stored = localStorage.getItem('ph_session');
    if (stored) State.user = JSON.parse(stored);
  },
  save() { localStorage.setItem('ph_session', JSON.stringify(State.user)); },
  clear(){ localStorage.removeItem('ph_session'); State.user = null; },
  login(email, password) {
    const users = DB.users();
    const u = users.find(x => x.email.toLowerCase() === email.toLowerCase() && x.passwordHash === simpleHash(password));
    if (!u) return null;
    State.user = u;
    Auth.save();
    return u;
  },
  register(data) {
    const users = DB.users();
    if (users.find(x => x.email.toLowerCase() === data.email.toLowerCase())) return { error: 'Email already registered.' };
    const newUser = {
      id:          DB.nextId(users),
      name:        data.name.trim(),
      email:       data.email.trim().toLowerCase(),
      passwordHash:simpleHash(data.password),
      phone:       data.phone || '',
      city:        data.city  || '',
      role:        'user',
      createdAt:   new Date().toISOString().slice(0,10),
    };
    users.push(newUser);
    DB.saveUsers(users);
    return { user: newUser };
  },
};

/* ═══════════════════════════════════════════════════════════════
   5. ROUTER
═══════════════════════════════════════════════════════════════ */
function showPage(name) {
  if (name === 'admin' && (!State.user || State.user.role !== 'admin')) { showPage('login'); return; }
  if (name === 'userprofile' && !State.user) { showPage('login'); return; }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + name);
  if (el) el.classList.add('active');

  document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === name));
  State.currentPage = name;

  const renders = {
    home:        renderHome,
    animals:     renderAnimalsPage,
    profile:     renderProfilePage,
    swipe:       initSwipePage,
    info:        renderInfoPage,
    userprofile: renderUserProfile,
    admin:       renderAdminPage,
  };
  if (renders[name]) renders[name]();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ═══════════════════════════════════════════════════════════════
   6. NAVBAR
═══════════════════════════════════════════════════════════════ */
function updateNav() {
  const authDiv = document.getElementById('navAuth');
  const adminBtn = document.querySelector('.nav-btn.admin-only');
  const u = State.user;

  if (u) {
    const icon = u.role === 'admin' ? '👑' : '👤';
    authDiv.innerHTML = `
      <div class="user-chip">
        <button class="link-btn" style="font-weight:600" onclick="showPage('userprofile')">${icon} ${u.name.split(' ')[0]}</button>
        <button class="btn-logout" onclick="doLogout()">Logout</button>
      </div>`;
    if (adminBtn) adminBtn.classList.toggle('hidden', u.role !== 'admin');
  } else {
    authDiv.innerHTML = `<button class="btn-primary" onclick="showPage('login')">Login</button>`;
    if (adminBtn) adminBtn.classList.add('hidden');
  }
}

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ═══════════════════════════════════════════════════════════════
   7. SHARED HELPERS
═══════════════════════════════════════════════════════════════ */
function tag(label, cls) { return `<span class="tag ${cls}">${label}</span>`; }
function typeTag(type) {
  const map = { Cat:'t-coral', Dog:'t-green', Bird:'t-blue', Rabbit:'t-purple',Hamster:'t-blue'};
  return tag(type, map[type] || 't-brown');
}
function typeClass(type) { return (type||'').toLowerCase(); }

function photoHTML(a, size='card') {
  const cls = typeClass(a.type);
  if (a.photoUrl) {
    const h = size === 'profile' ? 340 : size === 'swipe' ? 260 : 180;
    return `<img src="${escHtml(a.photoUrl)}" alt="${escHtml(a.name)}"
      style="width:100%;height:${h}px;object-fit:cover;display:block"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <div class="card-emoji-fallback" style="display:none;font-size:${size==='profile'?130:size==='swipe'?100:76}px;height:${h}px;width:100%;align-items:center;justify-content:center">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`;
  }
  return `<div class="card-emoji-fallback" style="font-size:${size==='profile'?130:size==='swipe'?100:76}px">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`;
}

function cardHTML(a, delay=0) {
  const cls = typeClass(a.type);
  return `
    <div class="animal-card" style="animation-delay:${delay}s" onclick="openProfile(${a.id})">
      <div class="card-photo-wrap ${cls}">
        ${photoHTML(a,'card')}
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-name">${escHtml(a.name)}</span>
          ${typeTag(a.type)}
        </div>
        <p class="card-sub">${escHtml(a.breed)} · ${a.age}yr · ${a.gender}</p>
        <p class="card-city">📍 ${escHtml(a.city)}</p>
        <button class="card-btn">View Profile →</button>
      </div>
    </div>`;
}

function escHtml(s) {
  return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function fmtDate(s) {
  if (!s) return '';
  return new Date(s).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
}

function toast(msg, type='success', duration=3000) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast ${type}`;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), duration);
}

function mostCommon(arr) {
  if (!arr.length) return null;
  const f = {};
  arr.forEach(v => f[v] = (f[v]||0)+1);
  return Object.entries(f).sort((a,b)=>b[1]-a[1])[0][0];
}

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function openModal(id)  { document.getElementById(id).classList.remove('hidden'); }
function closeModalOutside(e, id) { if (e.target.id === id) closeModal(id); }

/* ═══════════════════════════════════════════════════════════════
   8. HOME PAGE
═══════════════════════════════════════════════════════════════ */
function renderHome() {
  const animals = DB.animals();
  const requests = DB.requests();
  const users = DB.users();

  // Stats
  document.getElementById('statAnimals').textContent   = animals.length;
  document.getElementById('statUsers').textContent     = users.filter(u=>u.role==='user').length;
  document.getElementById('statRequests').textContent  = requests.filter(r=>r.status==='accepted').length;

  // Featured grid
  const featured = animals.filter(a=>a.featured).slice(0,4);
  const fg = document.getElementById('featuredGrid');
  if (fg) fg.innerHTML = featured.map((a,i)=>cardHTML(a,i*0.08)).join('');

  // Type preview
  const types = [
    { type:'Cat',    emoji:'🐱', label:'Cats',    sub:'Independent & affectionate companions' },
    { type:'Dog',    emoji:'🐶', label:'Dogs',    sub:'Loyal, energetic, and loving' },
    { type:'Bird',   emoji:'🦜', label:'Birds',   sub:'Colorful, musical, and intelligent' },
    { type:'Rabbit', emoji:'🐰', label:'Rabbits', sub:'Gentle, quiet, and endearing' },
    { type:'Turtle', emoji:'🐢', label:'Turtles', sub:'Slow and steady, with a long lifespan' },
    { type:'Hamster', emoji:'🐹', label:'Hamsters', sub:'Small, cute, and great for beginners' },
    { type:'Reptile', emoji:'🦎', label:'Reptiles', sub:'Unique pets with interesting behaviors' },
    { type:'Fish', emoji:'🐟', label:'Fish', sub:'Relaxing to watch and easy to care for' },
    { type:'Insect', emoji:'🐜', label:'Insects', sub:'Fascinating creatures with unique characteristics' },
    { type:'Mammal', emoji:'🐎', label:'Mammals', sub:'Warm-blooded animals with hair or fur' }
  ];
  const tpg = document.getElementById('typePreviewGrid');
  if (tpg) tpg.innerHTML = types.map(t=>`
    <div class="type-preview-card" onclick="showPage('info')">
      <div class="type-preview-emoji">${t.emoji}</div>
      <div class="type-preview-name">${t.label}</div>
      <div class="type-preview-sub">${t.sub}</div>
    </div>`).join('');
}

/* ═══════════════════════════════════════════════════════════════
   9. ANIMALS PAGE
═══════════════════════════════════════════════════════════════ */
function renderAnimalsPage() {
  populateCityFilter();
  filterAnimals();
}

function populateCityFilter() {
  const sel = document.getElementById('cityFilter');
  if (!sel) return;
  const cities = [...new Set(DB.animals().map(a=>a.city))].sort();
  sel.innerHTML = `<option value="">All Cities</option>` + cities.map(c=>`<option${State.filters.city===c?' selected':''}>${c}</option>`).join('');
}

function filterAnimals() {
  State.filters.search = document.getElementById('searchInput')?.value || '';
  State.filters.type   = document.getElementById('typeFilter')?.value  || '';
  State.filters.city   = document.getElementById('cityFilter')?.value  || '';
  State.filters.gender = document.getElementById('genderFilter')?.value|| '';

  const s = State.filters.search.toLowerCase();
  const filtered = DB.animals().filter(a => {
    if (s && !a.name.toLowerCase().includes(s) && !a.breed.toLowerCase().includes(s)) return false;
    if (State.filters.type   && a.type   !== State.filters.type)   return false;
    if (State.filters.city   && a.city   !== State.filters.city)   return false;
    if (State.filters.gender && a.gender !== State.filters.gender) return false;
    return true;
  });

  const grid = document.getElementById('animalsGrid');
  const none = document.getElementById('noAnimals');
  const lbl  = document.getElementById('animalCountLabel');
  if (lbl) lbl.textContent = `${filtered.length} animal${filtered.length!==1?'s':''} looking for a home`;

  if (filtered.length === 0) {
    if (grid) grid.innerHTML = '';
    none?.classList.remove('hidden');
  } else {
    none?.classList.add('hidden');
    if (grid) grid.innerHTML = filtered.map((a,i)=>cardHTML(a,i*0.04)).join('');
  }

}

function clearFilters() {
  ['searchInput','typeFilter','cityFilter','genderFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  State.filters = { search:'', type:'', city:'', gender:'' };
  document.querySelectorAll('.pill').forEach(p=>p.classList.remove('active'));
  document.querySelector('.pill')?.classList.add('active');
  filterAnimals();
}

function setPill(type, el) {
  document.querySelectorAll('.pill').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  const tf = document.getElementById('typeFilter');
  if (tf) tf.value = type;
  filterAnimals();
}

/* ═══════════════════════════════════════════════════════════════
   10. ANIMAL PROFILE
═══════════════════════════════════════════════════════════════ */
function openProfile(id) {
  const animals = DB.animals();
  State.viewAnimal = animals.find(a=>a.id===id);
  if (!State.viewAnimal) return;
  showPage('profile');
}

function renderProfilePage() {
  const a = State.viewAnimal;
  if (!a) return;
  const el = document.getElementById('profileContent');
  if (!el) return;

  const isAdmin = State.user?.role === 'admin';
  const isLoggedIn = !!State.user;
  const cls = typeClass(a.type);
  const vax = a.vaccinated
    ? tag('Vaccinated ✓','t-green')
    : tag('Not Vaccinated','t-muted');

  const likesHTML = (a.likes||[]).map(l=>`<div class="ld-item"><span>✓</span>${escHtml(l)}</div>`).join('');
  const dislikesHTML = (a.dislikes||[]).map(d=>`<div class="ld-item"><span>✗</span>${escHtml(d)}</div>`).join('');

  const adminBtns = isAdmin ? `
    <div class="admin-profile-actions">
      <button class="btn-sm btn-edit" onclick="openEditAnimalModal(${a.id})">✏️ Edit</button>
      <button class="btn-sm btn-delete" onclick="deleteAnimalFromProfile(${a.id})">🗑️ Delete</button>
    </div>` : '';

  const adoptSection = isLoggedIn
    ? `<div class="adopt-actions">
        <button class="btn-primary btn-block" onclick="openRequestModal(${a.id})">🐾 Submit Adoption Request</button>
        <button class="btn-outline btn-block" onclick="window.location='mailto:${escHtml(a.ownerEmail)}'">✉️ Email Owner</button>
       </div>`
    : `<div style="margin-top:16px;padding:12px;background:var(--gold-l);border-radius:var(--r-sm);font-size:13px;text-align:center;color:var(--brown)">
        <button class="link-btn" onclick="showPage('login')">Login</button> to submit an adoption request
       </div>`;

  el.innerHTML = `
    <button class="back-btn" onclick="history.length>1&&document.referrer?history.back():showPage('animals')">← Back</button>
    ${adminBtns}
    <div class="profile-layout a-fadeUp">
      <!-- Left column -->
      <div>
        <div class="profile-photo-box ${cls}">
          ${photoHTML(a,'profile')}
        </div>
        <div class="contact-box">
          <h3>📞 Contact Owner</h3>
          <p class="contact-name">${escHtml(a.ownerName||'Unknown')}</p>
          <p class="contact-det">📱 ${escHtml(a.ownerPhone||'—')}</p>
          <p class="contact-det">✉️ ${escHtml(a.ownerEmail||'—')}</p>
          ${adoptSection}
        </div>
      </div>

      <!-- Right column -->
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          ${typeTag(a.type)} ${vax}
        </div>
        <h1 class="profile-name">${escHtml(a.name)}</h1>
        <p class="profile-city">📍 ${escHtml(a.city)}</p>
        <p class="profile-desc">${escHtml(a.description)}</p>

        <div class="likes-dislikes">
          <div class="ld-box likes">
            <h3>❤️ Loves</h3>
            ${likesHTML || '<p style="font-size:13px;color:var(--muted)">Not specified</p>'}
          </div>
          <div class="ld-box dislikes">
            <h3>🚫 Dislikes</h3>
            ${dislikesHTML || '<p style="font-size:13px;color:var(--muted)">Not specified</p>'}
          </div>
        </div>

        <div class="info-card">
          <h3>Animal Details</h3>
          ${infoRow('🏷️','Breed', a.breed)}
          ${infoRow('⚥','Gender', a.gender)}
          ${infoRow('🎂','Age', `${a.age} year${a.age>1?'s':''}`)}
          ${infoRow('🎨','Color', a.color)}
          ${infoRow('⚖️','Weight', `${a.weight} kg`)}
          ${infoRow('🏥','Health', a.health)}
          ${infoRow('😸','Behavior', a.behavior)}
          ${infoRow('👶','Good with Kids', a.goodWithKids?'Yes ✓':'Prefer adults')}
          ${infoRow('📅','Listed', fmtDate(a.createdAt))}
        </div>
      </div>
    </div>`;
}

function infoRow(icon, label, val) {
  return `<div class="info-row"><span class="info-icon">${icon}</span><span class="info-label">${label}</span><span class="info-val">${escHtml(String(val||'—'))}</span></div>`;
}

function deleteAnimalFromProfile(id) {
  if (!confirm('Remove this animal from listings?')) return;
  const animals = DB.animals().filter(a=>a.id!==id);
  DB.saveAnimals(animals);
  toast('Animal removed.', 'success');
  showPage('animals');
}

/* ═══════════════════════════════════════════════════════════════
   11. SWIPE GAME
═══════════════════════════════════════════════════════════════ */
const Swipe = {
  drag: { active:false, startX:0, currentX:0, wasDragged:false, threshold:90 },

  init() {
    const s = State.swipe;
    s.animals  = [...DB.animals()].sort(()=>Math.random()-.5);
    s.index    = 0;
    s.liked    = [];
    s.skipped  = [];
    s.done     = false;
    document.getElementById('swipeGameArea').classList.remove('hidden');
    document.getElementById('swipeResults').classList.add('hidden');
    this.renderCard();
    this.setupDrag();
  },

  renderCard() {
    const s = State.swipe;
    const a = s.animals[s.index];
    if (!a) { this.showResults(); return; }

    const total = s.animals.length;
    const pct = (s.index / total) * 100;
    document.getElementById('swipeBarFill').style.width = pct + '%';
    document.getElementById('swipeCounter').textContent = `${s.index+1} of ${total}`;
    document.getElementById('swipeStatLine').textContent = `Liked: ${s.liked.length} · Skipped: ${s.skipped.length}`;

    const cls = typeClass(a.type);
    const el = document.getElementById('swipeCardEl');
    el.className = `swipe-card ${cls}`;
    el.style.transform = '';
    el.style.transition = '';

    const photo = a.photoUrl
      ? `<img src="${escHtml(a.photoUrl)}" style="width:100%;height:260px;object-fit:cover;display:block"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
           alt="${escHtml(a.name)}">
         <div class="swipe-card-photo" style="display:none">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`
      : `<div class="swipe-card-photo">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`;

    el.innerHTML = `
      ${photo}
      <div class="swipe-card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span class="swipe-card-name">${escHtml(a.name)}</span>
          ${typeTag(a.type)}
        </div>
        <p class="swipe-card-sub">${escHtml(a.breed)} · ${a.age}yr · ${a.gender} · ${escHtml(a.city)}</p>
        <p class="swipe-card-desc">${escHtml((a.description||'').slice(0,110))}…</p>
        <div class="swipe-card-tags">
          ${tag(a.behavior,'t-green')}
          ${tag(a.goodWithKids?'Kid-friendly':'Adults only','t-gold')}
          ${tag(a.vaccinated?'Vaccinated':'Unvaccinated',a.vaccinated?'t-green':'t-muted')}
        </div>
      </div>`;
  },

  setupDrag() {
    const card = document.getElementById('swipeCardEl');
    const likeL = document.getElementById('swipeLikeLabel');
    const skipL = document.getElementById('swipeSkipLabel');
    const d = this.drag;

    const onStart = (x) => {
      d.active = true; d.startX = x; d.wasDragged = false; d.currentX = 0;
      card.style.transition = 'none';
    };
    const onMove = (x) => {
      if (!d.active || State.swipe.done) return;
      const dx = x - d.startX;
      d.currentX = dx;
      if (Math.abs(dx) > 8) d.wasDragged = true;
      card.style.transform = `translateX(${dx}px) rotate(${dx*0.07}deg)`;
      likeL.style.opacity = dx > 20 ? Math.min(1, (dx-20)/60).toString() : '0';
      skipL.style.opacity = dx < -20 ? Math.min(1, (-dx-20)/60).toString() : '0';
    };
    const onEnd = () => {
      if (!d.active) return;
      d.active = false;
      likeL.style.opacity = '0';
      skipL.style.opacity = '0';
      if (!d.wasDragged) return; // click handled separately
      card.style.transition = '';
      if (d.currentX > d.threshold)       doSwipe('right');
      else if (d.currentX < -d.threshold) doSwipe('left');
      else { card.style.transform = ''; }
    };

    // Remove previous listeners by cloning
    const newCard = card.cloneNode(false);
    card.parentNode.replaceChild(newCard, card);
    newCard.id = 'swipeCardEl';
    newCard.innerHTML = card.innerHTML;
    // Re-render
    this.renderCard();

    const c = document.getElementById('swipeCardEl');
    c.addEventListener('mousedown',  e => onStart(e.clientX));
    c.addEventListener('touchstart', e => { e.preventDefault(); onStart(e.touches[0].clientX); }, { passive:false });
    c.addEventListener('touchmove',  e => { e.preventDefault(); onMove(e.touches[0].clientX);  }, { passive:false });
    c.addEventListener('touchend',   onEnd);
    document.addEventListener('mousemove', e => onMove(e.clientX));
    document.addEventListener('mouseup',   onEnd);
  },

  showResults() {
    const s = State.swipe;
    s.done = true;
    document.getElementById('swipeGameArea').classList.add('hidden');
    document.getElementById('swipeResults').classList.remove('hidden');
    document.getElementById('resultsHeadline').textContent = `You liked ${s.liked.length} animal${s.liked.length!==1?'s':''}!`;

    const suggestions = this.computeSuggestions();
    const prefTypes   = [...new Set(s.liked.map(a=>a.type))];
    const prefCities  = [...new Set(s.liked.map(a=>a.city))];
    document.getElementById('resultsSubline').textContent =
      s.liked.length ? `Preferences: ${prefTypes.join(', ')} · ${prefCities.join(', ')}` : 'Explore animals below';

    const resultCard = (a,extra='') => `
      <div class="result-card ${extra}" onclick="openProfile(${a.id})">
        ${a.photoUrl
          ? `<img src="${escHtml(a.photoUrl)}" alt="${escHtml(a.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
             <div style="display:none;font-size:40px">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`
          : `<div class="result-card-emoji">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</div>`}
        <div class="result-card-name">${escHtml(a.name)}</div>
        <div class="result-card-sub">${a.type} · ${escHtml(a.city)}</div>
      </div>`;

    document.getElementById('likedGrid').innerHTML = s.liked.length
      ? `<div class="results-section"><h3>❤️ Your Liked Animals</h3><div class="results-grid">${s.liked.map(a=>resultCard(a)).join('')}</div></div>`
      : '';
    document.getElementById('suggestedGrid').innerHTML = suggestions.length
      ? `<div class="results-section"><h3>✨ We Think You'll Also Love</h3><p class="results-pref">Based on your swipes</p><div class="results-grid">${suggestions.map(a=>resultCard(a,'suggested')).join('')}</div></div>`
      : '';
  },

  computeSuggestions() {
    const s = State.swipe;
    if (!s.liked.length) return DB.animals().slice(0,4);
    const likedIds  = new Set(s.liked.map(a=>a.id));
    const domType   = mostCommon(s.liked.map(a=>a.type));
    const domCity   = mostCommon(s.liked.map(a=>a.city));
    const avgAge    = s.liked.reduce((t,a)=>t+a.age,0)/s.liked.length;
    return DB.animals()
      .filter(a=>!likedIds.has(a.id))
      .map(a=>({...a, score:(a.type===domType?4:0)+(a.city===domCity?2:0)+(Math.abs(a.age-avgAge)<2?1:0)}))
      .sort((a,b)=>b.score-a.score).slice(0,4);
  },
};

function initSwipePage() { Swipe.init(); }

function doSwipe(dir) {
  const s = State.swipe;
  if (s.done || s.index >= s.animals.length) return;
  const a = s.animals[s.index];
  const card = document.getElementById('swipeCardEl');
  card.classList.add(dir==='right'?'going-right':'going-left');
  setTimeout(() => {
    if (dir==='right') s.liked.push(a); else s.skipped.push(a);
    s.index++;
    if (s.index >= s.animals.length) { Swipe.showResults(); return; }
    Swipe.renderCard();
    Swipe.setupDrag();
  }, 420);
}

function swipeCardClick() {
  if (Swipe.drag.wasDragged) return;
  const a = State.swipe.animals[State.swipe.index];
  if (a) { State.viewAnimal = a; showPage('profile'); }
}

function resetSwipe() { Swipe.init(); }

/* ═══════════════════════════════════════════════════════════════
   12. INFO PAGE
═══════════════════════════════════════════════════════════════ */
var ANIMAL_INFO = [
  {
    type:'Cat', emoji:'🐱', title:'Cats',
    intro:'Cats are graceful, independent, and deeply affectionate on their own terms. They adapt beautifully to apartment life and are among the most popular companion animals in the world.',
    personality:['Independent thinkers','Curious & playful','Bond deeply with chosen humans','Can be territorial','Often nocturnal'],
    care:['Daily feeding (wet + dry food)','Fresh water always available','Litter box cleaned daily','Vet check-up twice a year','Interactive toys & enrichment'],
    breeds:['Persian','Siamese','Scottish Fold','Maine Coon','Bengal','Ragdoll','Abyssinian'],
    fact:'Cats spend 70% of their lives sleeping — up to 16 hours a day! They purr not just when happy, but also to self-soothe when anxious or in pain.',
    likes:['High perches','Hunting toys','Warm sunny spots','Being groomed'],
    dislikes:['Sudden loud noises','Water','Boredom','Being forced to cuddle'],
  },
  {
    type:'Dog', emoji:'🐶', title:'Dogs',
    intro:'Dogs are humanity\'s oldest companions — loyal, emotionally intelligent, and deeply social. They thrive on human connection and make every day brighter with their unconditional love.',
    personality:['Extremely loyal & loving','Social and pack-oriented','Eager to please','Highly trainable','Emotionally perceptive'],
    care:['Daily exercise (30min–2hrs depending on breed)','Nutritious meals twice daily','Regular grooming','Annual vaccinations & vet visits','Mental stimulation & training'],
    breeds:['Golden Retriever','German Shepherd','Beagle','Poodle','Labrador','Husky','Bulldog'],
    fact:'Dogs can recognize over 150 words and gestures. Their sense of smell is 10,000–100,000 times more powerful than humans — they literally see the world through their nose.',
    likes:['Walks & outdoor time','Fetch and play','Affection from family','Learning new tricks'],
    dislikes:['Being left alone','Boredom and under-stimulation','Thunderstorms','Unfamiliar environments'],
  },
  {
    type:'Bird', emoji:'🦜', title:'Birds',
    intro:'Birds are vibrant, intelligent, and incredibly social animals. From melodious songs to mimicking speech, they bring music and joy to any home. Many species form lifelong bonds with their owners.',
    personality:['Highly intelligent','Vocal and communicative','Social with humans','Can mimic speech and sounds','Curious and playful'],
    care:['Fresh food & water daily (seeds, pellets, fruit)','Large, clean cage','Out-of-cage time daily','Avoid toxic foods: avocado, chocolate, caffeine','Regular vet check-ups'],
    breeds:['Budgerigar','Cockatiel','African Grey','Lovebird','Conure','Macaw','Canary'],
    fact:'African Grey parrots have the cognitive abilities of a 5-year-old child. Some parrots can live over 80 years — a lifelong commitment to a companion!',
    likes:['Singing and talking','Colorful toys','Perching high','Social interaction'],
    dislikes:['Drafts and cold','Smoke and fumes','Loneliness','Sudden loud noises'],
  },
  {
    type:'Rabbit', emoji:'🐰', title:'Rabbits',
    intro:'Rabbits are gentle, quietly expressive animals that reward patience with deep bonds. They are clean, relatively quiet, and can even be litter-trained — making them wonderful indoor companions.',
    personality:['Gentle and docile','Intelligent and curious','Express happiness through binkying (jumping)','Form strong bonds with caregivers','Can be shy at first'],
    care:['Unlimited fresh hay (80% of diet)','Fresh leafy greens daily','Clean litter box','Minimum 3 hours free roam time daily','Spay/neuter recommended'],
    breeds:['Holland Lop','Flemish Giant','Rex','Mini Rex','Lionhead','Dutch','Angora'],
    fact:'A happy rabbit will "binky" — leap into the air and twist its body — as a pure expression of joy. They also purr softly by grinding their teeth when completely content.',
    likes:['Exploring and binkying','Leafy greens and fresh herbs','Digging and tunneling','Quiet environments'],
    dislikes:['Being picked up (most rabbits)','Heat above 28°C','Predator smells (dogs/cats nearby)','Isolation'],
  },
  {
    type:'Turtle', emoji:'🐢', title:'Turtles',
    intro:'Turtles are ancient, wise creatures that can live for decades. They are low-maintenance pets that can be fascinating to watch and interact with.',
    personality:['Calm and peaceful','Curious and explorative','Can be quite independent'],
    care:['Large tank or enclosure with proper filtration','Balanced diet of commercial turtle pellets and fresh vegetables','Regular water changes and tank cleaning','UVB lighting for health'],
    breeds:['Red-eared Slider','Painted Turtle','Box Turtle','Armadillo Tortoise'],
    fact:'Turtles have been around for over 200 million years and can live for several decades, making them long-term companions.',
    likes:['Swimming and exploring water','Basking in the sun','Eating a variety of vegetables and pellets'],
    dislikes:['Cold temperatures','Poor water quality','Lack of space or stimulation'],
  },
  {
    type:'Hamster', emoji:'🐹', title:'Hamsters',
    intro:'Hamsters are small, cute pets that are great for beginners. They are active at night and enjoy burrowing and playing.',
    personality:['Playful and curious','Can be territorial','Enjoy hiding and exploring'],
    care:['Small but clean cage with proper bedding','Balanced diet of commercial hamster pellets and fresh vegetables','Regular cleaning of the cage','Exercise wheel for physical activity'],
    breeds:['Syrian Hamster','Dwarf Hamster','Roborovski Hamster','Chinese Hamster'],
    fact:'Hamsters can run up to 8 miles per hour on their wheels, making them excellent athletes for their size.',
    likes:['Exploring and playing','Eating a variety of vegetables and pellets','Hiding in their tunnels'],
    dislikes:['Being handled too much (can be stressed)','Cold temperatures','Lack of space or stimulation'],
  },
  {
    type:'Reptile', emoji:'🦎', title:'Reptiles',
    intro:'Reptiles are fascinating creatures with diverse needs and behaviors. They require specialized care and habitats to thrive.',
    personality:['Independent and low-maintenance','Can be quite docile','Require specific environmental conditions'],
    care:['Proper heating and lighting','Balanced diet of appropriate prey items','Regular tank cleaning and maintenance','Veterinary care from herpetologists'],
    breeds:['Bearded Dragon','Leopard Gecko','Corn Snake','Ball Python'],
    fact:'Reptiles have been around for over 300 million years and are some of the most successful vertebrates on Earth.',
    likes:['Basking in heat lamps','Hunting for prey','Exploring their enclosure'],
    dislikes:['Stress from handling','Inadequate heating or lighting','Poor hygiene in their habitat'],
  },
  {
    type:'Fish', emoji:'🐟', title:'Fish',
    intro:'Fish are calming, low-maintenance pets that can add beauty to any space. They require proper tank care and water conditions to thrive.',
    personality:['Calm and peaceful','Can be quite social (depending on species)','Require specific water conditions'],
    care:['Proper tank size and filtration','Balanced diet of commercial fish food and occasional treats','Regular water changes and tank maintenance','Monitoring of water parameters'],
    breeds:['Betta Fish','Goldfish','Guppy','Neon Tetra'],
    fact:'Fish have been kept as pets for over 2,000 years, with goldfish being one of the most popular species due to their hardiness and vibrant colors.',
    likes:['Swimming and exploring their tank','Eating a variety of fish food','Having hiding spots in their environment'],
    dislikes:['Poor water quality','Overcrowding in the tank','Sudden changes in their environment'],
  },
  {
    type:'Insect', emoji:'🐜', title:'Insects',
    intro:'Insects are fascinating creatures with unique behaviors and care requirements. They can be rewarding pets for those interested in their biology and ecology.',
    personality:['Curious and active','Can be quite social (depending on species)','Require specific environmental conditions'],
    care:['Proper habitat with appropriate substrate and hiding places','Balanced diet of appropriate prey items','Regular cleaning and maintenance of the habitat','Veterinary care from entomologists'],
    breeds:['Firefly','Praying Mantis','Stick Insect','Leafcutter Ant'],
    fact:'Insects are the most diverse group of animals on Earth, with over a million described species.',
    likes:['Exploring their habitat','Eating a variety of insects and plants','Hiding in their shelters'],
    dislikes:['Stress from handling','Inadequate habitat conditions','Poor hygiene in their environment'],
  },
  {
    type:'Mammal', emoji:'🐎', title:'Mammals',
    intro:'Mammals are warm-blooded animals with hair or fur. They are diverse in size and behavior, and many can be kept as pets.',
    personality:['Varies widely by species','Can be social and affectionate','Require specific care based on species'],
    care:['Proper diet based on species','Appropriate habitat and enrichment','Regular veterinary care','Social interaction for social species'],
    breeds:['Ferret','Guinea Pig','Chinchilla','Sugar Glider'],
    fact:'Mammals are the only animals that produce milk to feed their young, a defining characteristic of this class.',
    likes:['Social interaction (for social species)','Exploring their environment','Eating a variety of foods based on their dietary needs'],
    dislikes:['Stress from handling (for some species)','Inadequate habitat conditions','Lack of social interaction (for social species)'],
  },
];

function renderInfoPage() {
  const grid = document.getElementById('infoGrid');
  if (!grid) return;
  grid.innerHTML = ANIMAL_INFO.map(info => `
    <div class="info-section a-fadeUp">
      <div class="info-section-header">
        <div class="info-section-emoji">${info.emoji}</div>
        <div class="info-section-intro">
          <h2>${info.title}</h2>
          <p>${info.intro}</p>
        </div>
      </div>
      <div class="info-section-body">
        <div class="info-block">
          <h4>🧠 Personality</h4>
          <ul>${info.personality.map(p=>`<li><span>•</span>${p}</li>`).join('')}</ul>
        </div>
        <div class="info-block">
          <h4>🛁 Care Needs</h4>
          <ul>${info.care.map(c=>`<li><span>•</span>${c}</li>`).join('')}</ul>
        </div>
        <div class="info-block">
          <h4>🐾 Common Breeds</h4>
          <ul>${info.breeds.map(b=>`<li><span>•</span>${b}</li>`).join('')}</ul>
        </div>
        <div class="info-fact">
          <strong>💡 Fun Fact:</strong> ${info.fact}
        </div>
      </div>
    </div>`).join('');
}

/* ═══════════════════════════════════════════════════════════════
   13. AUTH PAGES
═══════════════════════════════════════════════════════════════ */
function doLogin() {
  const email = document.getElementById('loginEmail')?.value.trim();
  const pass  = document.getElementById('loginPass')?.value;
  const errEl = document.getElementById('loginError');
  errEl.classList.add('hidden');
  if (!email || !pass) { showAlert(errEl,'Please enter email and password.'); return; }
  const user = Auth.login(email, pass);
  if (!user) { showAlert(errEl,'Invalid email or password.'); return; }
  updateNav();
  toast(`Welcome back, ${user.name.split(' ')[0]}! 🐾`);
  showPage(user.role === 'admin' ? 'admin' : 'home');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPass').value  = '';
}

function doRegister() {
  const name   = document.getElementById('regName')?.value.trim();
  const email  = document.getElementById('regEmail')?.value.trim();
  const pass   = document.getElementById('regPass')?.value;
  const pass2  = document.getElementById('regPass2')?.value;
  const phone  = document.getElementById('regPhone')?.value.trim();
  const city   = document.getElementById('regCity')?.value.trim();
  const errEl  = document.getElementById('registerError');
  const sucEl  = document.getElementById('registerSuccess');
  errEl.classList.add('hidden'); sucEl.classList.add('hidden');

  if (!name || !email || !pass) { showAlert(errEl,'Name, email and password are required.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAlert(errEl,'Please enter a valid email.'); return; }
  if (pass.length < 6) { showAlert(errEl,'Password must be at least 6 characters.'); return; }
  if (pass !== pass2)  { showAlert(errEl,'Passwords do not match.'); return; }

  const result = Auth.register({ name, email, password:pass, phone, city });
  if (result.error) { showAlert(errEl, result.error); return; }

  showAlert(sucEl, 'Account created! Redirecting to login…', false);
  setTimeout(() => { showPage('login'); }, 1600);
}

function doLogout() {
  Auth.clear();
  updateNav();
  toast('Logged out. See you soon! 👋');
  showPage('home');
}

function showAlert(el, msg, isError=true) {
  el.textContent = msg;
  el.className = isError ? 'alert-error' : 'alert-success';
  el.classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════════════════
   14. USER PROFILE PAGE
═══════════════════════════════════════════════════════════════ */
function renderUserProfile() {
  const u = State.user;
  if (!u) { showPage('login'); return; }
  const el = document.getElementById('userProfileContent');
  if (!el) return;

  const requests  = DB.requests().filter(r=>r.userId===u.id);
  const donations = DB.donations().filter(d=>d.userId===u.id);
  const animals   = DB.animals();
  const isAdmin   = u.role === 'admin';

  

  const requestsHTML = requests.length
    ? requests.map(r => {
        const a = animals.find(x=>x.id===r.animalId);
        return `<div class="request-item">
          <div class="request-emoji">${a?.emoji||'🐾'}</div>
          <div class="request-info">
            <div class="request-animal">${escHtml(a?.name||'Unknown animal')}</div>
            <div class="request-msg">${escHtml(r.message.slice(0,80))}${r.message.length>80?'…':''}</div>
            <div class="request-date">${fmtDate(r.createdAt)}</div>
          </div>
          <span class="status-${r.status}">${r.status}</span>
        </div>`;
      }).join('')
    : '<p style="color:var(--muted);font-size:14px">No adoption requests yet. <button class="link-btn" onclick="showPage(\'animals\')">Browse animals</button></p>';

  const donationsHTML = donations.length
    ? donations.map(d=>`
        <div class="donation-item">
          <div>
            <div class="donation-msg">${escHtml(d.message||'Donation to PawHome')}</div>
            <div class="donation-date">${fmtDate(d.createdAt)}</div>
          </div>
          <div class="donation-amount">${Number(d.amount).toLocaleString()} DZD</div>
        </div>`).join('')
    : '<p style="color:var(--muted);font-size:14px">No donations yet. Every bit helps the animals! 🐾</p>';

  el.innerHTML = `
    <h1 class="page-title">My Profile</h1>
    <div class="user-profile-layout">
      <!-- Sidebar -->
      <div>
        <div class="user-info-card">
          <div class="user-avatar">${u.name.charAt(0).toUpperCase()}</div>
          <h3>${escHtml(u.name)}</h3>
          <span class="user-role-badge">${tag(isAdmin?'👑 Admin':'👤 User',isAdmin?'t-gold':'t-green')}</span>
          <div class="user-detail"><span class="user-detail-icon">✉️</span>${escHtml(u.email)}</div>
          ${u.phone?`<div class="user-detail"><span class="user-detail-icon">📱</span>${escHtml(u.phone)}</div>`:''}
          ${u.city?`<div class="user-detail"><span class="user-detail-icon">📍</span>${escHtml(u.city)}</div>`:''}
          <div class="user-detail"><span class="user-detail-icon">📅</span>Member since ${fmtDate(u.createdAt)}</div>

          <div style="margin-top:20px">
            <div id="editInfoToggle">
              <button class="btn-outline btn-block" onclick="toggleEditInfo()">✏️ Edit Info</button>
            </div>
            <div id="editInfoForm" class="user-edit-form hidden">
              <div class="form-field"><label>Name</label><input id="editName"  class="form-input" value="${escHtml(u.name)}"/></div>
              <div class="form-field"><label>Phone</label><input id="editPhone" class="form-input" value="${escHtml(u.phone||'')}"/></div>
              <div class="form-field"><label>City</label><input id="editCity"  class="form-input" value="${escHtml(u.city||'')}"/></div>
              <button class="btn-primary btn-block" onclick="saveUserInfo()">Save Changes</button>
              <button class="btn-outline  btn-block" onclick="toggleEditInfo()">Cancel</button>
            </div>
          </div>
        </div>

        <div style="margin-top:16px">
          <button class="btn-coral btn-block" onclick="openModal('modalDonate')">❤️ Make a Donation</button>
        </div>
        ${isAdmin?`<div style="margin-top:10px"><button class="btn-green btn-block" onclick="showPage('admin')">👑 Admin Panel</button></div>`:''}
      </div>

      <!-- Main content -->
      <div>
        <div class="profile-section">
          <h3>🐾 My Adoption Requests</h3>
          ${requestsHTML}
        </div>
        <div class="profile-section">
          <h3>💛 My Donations</h3>
          <div style="margin-bottom:12px;font-size:13px;color:var(--muted)">
            Total donated: <strong style="color:var(--green)">${donations.reduce((s,d)=>s+Number(d.amount),0).toLocaleString()} DZD</strong>
          </div>
          ${donationsHTML}
        </div>
      </div>
    </div>`;
}

function toggleEditInfo() {
  document.getElementById('editInfoForm').classList.toggle('hidden');
}

function saveUserInfo() {
  const name  = document.getElementById('editName')?.value.trim();
  const phone = document.getElementById('editPhone')?.value.trim();
  const city  = document.getElementById('editCity')?.value.trim();
  if (!name) { toast('Name cannot be empty.','error'); return; }
  const users = DB.users();
  const idx   = users.findIndex(u=>u.id===State.user.id);
  if (idx<0) return;
  users[idx].name  = name;
  users[idx].phone = phone;
  users[idx].city  = city;
  DB.saveUsers(users);
  State.user = users[idx];
  Auth.save();
  updateNav();
  toast('Profile updated! ✓');
  renderUserProfile();
}

/* ═══════════════════════════════════════════════════════════════
   15. ADOPTION REQUESTS
═══════════════════════════════════════════════════════════════ */
function openRequestModal(animalId) {
  if (!State.user) { showPage('login'); return; }
  const a = DB.animals().find(x=>x.id===animalId);
  document.getElementById('reqAnimalId').value  = animalId;
  document.getElementById('reqAnimalName').textContent = `🐾 Adopting: ${a?.name||''}`;
  document.getElementById('reqMessage').value = '';
  openModal('modalRequest');
}

function submitRequest() {
  const animalId = parseInt(document.getElementById('reqAnimalId').value);
  const message  = document.getElementById('reqMessage').value.trim();
  if (!message) { toast('Please write a message.','error'); return; }
  const requests = DB.requests();
  const already  = requests.find(r=>r.userId===State.user.id && r.animalId===animalId && r.status==='pending');
  if (already) { toast('You already submitted a request for this animal.','error'); return; }
  requests.push({
    id:        DB.nextId(requests),
    userId:    State.user.id,
    animalId,
    message,
    status:    'pending',
    createdAt: new Date().toISOString().slice(0,10),
  });
  DB.saveRequests(requests);
  closeModal('modalRequest');
  toast('Adoption request sent! 🐾 The owner will be notified.');
}

/* ═══════════════════════════════════════════════════════════════
   16. DONATIONS
═══════════════════════════════════════════════════════════════ */
function submitDonation() {
  if (!State.user) { closeModal('modalDonate'); showPage('login'); return; }
  const amount = parseInt(document.getElementById('donateAmount').value);
  const msg    = document.getElementById('donateMsg').value.trim();
  if (!amount || amount < 100) { toast('Minimum donation is 100 DZD.','error'); return; }
  const donations = DB.donations();
  donations.push({
    id:        DB.nextId(donations),
    userId:    State.user.id,
    amount,
    message:   msg,
    createdAt: new Date().toISOString().slice(0,10),
  });
  DB.saveDonations(donations);
  document.getElementById('donateAmount').value = '';
  document.getElementById('donateMsg').value    = '';
  closeModal('modalDonate');
  toast(`Thank you for donating ${amount.toLocaleString()} DZD! ❤️`);
}

/* ═══════════════════════════════════════════════════════════════
   17. ADMIN PAGE
═══════════════════════════════════════════════════════════════ */
function renderAdminPage() {
  renderAdminStats();
  renderAdminAnimals();
  renderAdminUsers();
  renderAdminRequests();
}

function renderAdminStats() {
  const animals   = DB.animals();
  const users     = DB.users();
  const requests  = DB.requests();
  const donations = DB.donations();
  const stats = [
    ['🐾', animals.length,  'Animals'],
    ['👥', users.length,    'Users'],
    ['📋', requests.length, 'Requests'],
    ['💛', `${donations.reduce((s,d)=>s+Number(d.amount),0).toLocaleString()} DZD`, 'Donations'],
    ['⭐', animals.filter(a=>a.featured).length, 'Featured'],
    ['✅', requests.filter(r=>r.status==='accepted').length, 'Accepted'],
  ];
  document.getElementById('adminStatsRow').innerHTML = stats.map(([icon,num,lbl])=>`
    <div class="admin-stat">
      <div class="admin-stat-icon">${icon}</div>
      <div class="admin-stat-num">${num}</div>
      <div class="admin-stat-lbl">${lbl}</div>
    </div>`).join('');
}

function renderAdminAnimals() {
  const animals = DB.animals();
  document.getElementById('adminAnimalTitle').textContent = `Animals (${animals.length})`;
  document.getElementById('adminAnimalBody').innerHTML = animals.map(a=>`
    <tr>
      <td class="td-emoji">${a.emoji||TYPE_EMOJI[a.type]||'🐾'}</td>
      <td class="td-name">${escHtml(a.name)}</td>
      <td>${typeTag(a.type)}</td>
      <td class="td-muted">${escHtml(a.city)}</td>
      <td class="td-muted">${a.age}yr</td>
      <td class="td-muted">${escHtml(a.ownerName||'—')}</td>
      <td>
        <button class="btn-sm ${a.featured?'btn-featured-on':'btn-featured-off'}" onclick="toggleFeatured(${a.id})">
          ${a.featured?'⭐ Featured':'Not Featured'}
        </button>
      </td>
      <td>
        <div class="td-actions">
          <button class="btn-sm btn-edit" onclick="openEditAnimalModal(${a.id})">✏️ Edit</button>
          <button class="btn-sm btn-delete" onclick="adminDeleteAnimal(${a.id})">🗑️</button>
        </div>
      </td>
    </tr>`).join('');
}

function renderAdminUsers() {
  const users = DB.users();
  document.getElementById('adminUserTitle').textContent = `Users (${users.length})`;
  document.getElementById('adminUserBody').innerHTML = users.map(u=>`
    <tr>
      <td class="td-name">${escHtml(u.name)}</td>
      <td class="td-muted">${escHtml(u.email)}</td>
      <td class="td-muted">${escHtml(u.city||'—')}</td>
      <td class="td-muted">${escHtml(u.phone||'—')}</td>
      <td><span class="${u.role==='admin'?'status-accepted':'status-pending'}">${u.role}</span></td>
      <td class="td-muted">${fmtDate(u.createdAt)}</td>
      <td>
        <div class="td-actions">
          ${u.role!=='admin'
            ? `<button class="btn-sm btn-role-admin" onclick="changeUserRole(${u.id},'admin')">Make Admin</button>`
            : u.id!==State.user?.id
              ? `<button class="btn-sm btn-role-user"  onclick="changeUserRole(${u.id},'user')">Revoke Admin</button>`
              : '<span style="font-size:12px;color:var(--muted)">You</span>'}
          ${u.id!==State.user?.id?`<button class="btn-sm btn-delete" onclick="deleteUser(${u.id})">🗑️</button>`:''}
        </div>
      </td>
    </tr>`).join('');
}

function renderAdminRequests() {
  const requests = DB.requests();
  const animals  = DB.animals();
  const users    = DB.users();
  document.getElementById('adminRequestBody').innerHTML = requests.length
    ? requests.map(r=>{
        const a = animals.find(x=>x.id===r.animalId);
        const u = users.find(x=>x.id===r.userId);
        return `<tr>
          <td class="td-name">${escHtml(u?.name||'Unknown')}</td>
          <td class="td-muted">${escHtml(a?.name||'Unknown')}</td>
          <td class="td-muted">${escHtml(r.message.slice(0,60))}…</td>
          <td><span class="status-${r.status}">${r.status}</span></td>
          <td class="td-muted">${fmtDate(r.createdAt)}</td>
          <td>
            <div class="td-actions">
              ${r.status==='pending'?`
                <button class="btn-sm btn-approve" onclick="updateRequest(${r.id},'accepted')">Accept</button>
                <button class="btn-sm btn-reject"  onclick="updateRequest(${r.id},'rejected')">Reject</button>
              `:''}
              <button class="btn-sm btn-delete" onclick="deleteRequest(${r.id})">🗑️</button>
            </div>
          </td>
        </tr>`;}).join('')
    : `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--muted)">No adoption requests yet</td></tr>`;
}

function switchAdminTab(name, el) {
  document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.admin-tab-content').forEach(c=>c.classList.add('hidden'));

  el.classList.add('active');
  document.getElementById('tab-'+name)?.classList.remove('hidden');
  document.getElementById('tab-'+name)?.classList.add('active');
}

function toggleFeatured(id) {
  const animals = DB.animals().map(a=>a.id===id?{...a,featured:!a.featured}:a);
  DB.saveAnimals(animals);
  renderAdminAnimals();
  toast('Featured status updated.');
}

function adminDeleteAnimal(id) {
  if (!confirm('Remove this animal permanently?')) return;
  DB.saveAnimals(DB.animals().filter(a=>a.id!==id));
  renderAdminPage();
  toast('Animal removed.','success');
}

function changeUserRole(id, role) {
  const users = DB.users().map(u=>u.id===id?{...u,role}:u);
  DB.saveUsers(users);
  renderAdminUsers();
  toast(`User role updated to ${role}.`);
}

function deleteUser(id) {
  if (!confirm('Delete this user account permanently?')) return;
  DB.saveUsers(DB.users().filter(u=>u.id!==id));
  renderAdminPage();
  toast('User deleted.','success');
}

function updateRequest(id, status) {
  const requests = DB.requests().map(r=>r.id===id?{...r,status}:r);
  DB.saveRequests(requests);
  renderAdminRequests();
  toast(`Request marked as ${status}.`,'success');
}

function deleteRequest(id) {
  if (!confirm('Delete this request?')) return;
  DB.saveRequests(DB.requests().filter(r=>r.id!==id));
  renderAdminRequests();
}

/* ═══════════════════════════════════════════════════════════════
   18. ANIMAL MODAL (Add / Edit)
═══════════════════════════════════════════════════════════════ */
function openAddAnimalModal() {
  document.getElementById('modalAnimalTitle').textContent = 'Add New Animal';
  document.getElementById('mAnimalId').value  = '';
  ['mName','mBreed','mColor','mCity','mOwnerName','mOwnerPhone','mOwnerEmail','mPhoto','mDesc','mLikes','mDislikes'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.value='';
  });
  document.getElementById('mAge').value   = '';
  document.getElementById('mWeight').value= '';
  document.getElementById('mType').value  = 'Cat';
  document.getElementById('mGender').value= 'Female';
  document.getElementById('mHealth').value= 'Good';
  document.getElementById('mBehavior').value='Calm';
  document.getElementById('mVaccinated').checked = false;
  document.getElementById('mKids').checked       = false;
  document.getElementById('mFeatured').checked   = false;
  openModal('modalAnimal');
}

function openEditAnimalModal(id) {
  const a = DB.animals().find(x=>x.id===id);
  if (!a) return;
  document.getElementById('modalAnimalTitle').textContent = `Edit: ${a.name}`;
  document.getElementById('mAnimalId').value     = a.id;
  document.getElementById('mName').value         = a.name;
  document.getElementById('mType').value         = a.type;
  document.getElementById('mBreed').value        = a.breed;
  document.getElementById('mGender').value       = a.gender;
  document.getElementById('mAge').value          = a.age;
  document.getElementById('mWeight').value       = a.weight;
  document.getElementById('mColor').value        = a.color;
  document.getElementById('mCity').value         = a.city;
  document.getElementById('mHealth').value       = a.health;
  document.getElementById('mBehavior').value     = a.behavior;
  document.getElementById('mOwnerName').value    = a.ownerName||'';
  document.getElementById('mOwnerPhone').value   = a.ownerPhone||'';
  document.getElementById('mOwnerEmail').value   = a.ownerEmail||'';
  document.getElementById('mPhoto').value        = a.photoUrl||'';
  document.getElementById('mDesc').value         = a.description||'';
  document.getElementById('mLikes').value        = (a.likes||[]).join(', ');
  document.getElementById('mDislikes').value     = (a.dislikes||[]).join(', ');
  document.getElementById('mVaccinated').checked = !!a.vaccinated;
  document.getElementById('mKids').checked       = !!a.goodWithKids;
  document.getElementById('mFeatured').checked   = !!a.featured;
  openModal('modalAnimal');
}

function saveAnimal() {
  const id      = document.getElementById('mAnimalId').value;
  const name    = document.getElementById('mName').value.trim();
  const breed   = document.getElementById('mBreed').value.trim();
  const city    = document.getElementById('mCity').value.trim();
  const age     = parseInt(document.getElementById('mAge').value);
  const type    = document.getElementById('mType').value;
  const weight = parseFloat(document.getElementById('mWeight').value);
  if (!name||!breed||!city||!age) { 
    toast('Please fill in all required fields.','error');
    return; }
  if(age<0||age>50) {
    toast('Please enter a valid age.','error');
    return;
  }
  if (weight<0||weight>500) {
    toast('Please enter a valid weight.','error');
    return;
  }

  const data = {
    name, breed, city, age, type,
    gender:      document.getElementById('mGender').value,
    weight:      parseFloat(document.getElementById('mWeight').value)||0,
    color:       document.getElementById('mColor').value.trim(),
    health:      document.getElementById('mHealth').value,
    behavior:    document.getElementById('mBehavior').value,
    ownerName:   document.getElementById('mOwnerName').value.trim(),
    ownerPhone:  document.getElementById('mOwnerPhone').value.trim(),
    ownerEmail:  document.getElementById('mOwnerEmail').value.trim(),
    photoUrl:    document.getElementById('mPhoto').value.trim(),
    description: document.getElementById('mDesc').value.trim(),
    likes:       document.getElementById('mLikes').value.split(',').map(s=>s.trim()).filter(Boolean),
    dislikes:    document.getElementById('mDislikes').value.split(',').map(s=>s.trim()).filter(Boolean),
    vaccinated:  document.getElementById('mVaccinated').checked,
    goodWithKids:document.getElementById('mKids').checked,
    featured:    document.getElementById('mFeatured').checked,
    emoji:       TYPE_EMOJI[type]||'🐾',
  };

  let animals = DB.animals();
  if (id) {
    animals = animals.map(a=>a.id===parseInt(id)?{...a,...data}:a);
    toast('Animal updated successfully! ✓');
  } else {
    data.id        = DB.nextId(animals);
    data.createdAt = new Date().toISOString().slice(0,10);
    animals.push(data);
    toast('Animal added successfully! 🐾');
  }
  DB.saveAnimals(animals);
  closeModal('modalAnimal');
  renderAdminPage();
}

/* ═══════════════════════════════════════════════════════════════
   19. INIT
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initDB();
  Auth.load();
  updateNav();
  showPage('home');
});
