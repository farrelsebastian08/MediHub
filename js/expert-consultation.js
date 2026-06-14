/**
 * js/expert-consultation.js
 * Expert Consultation Page — MediHub
 * Handles: consultation type selection, doctor search/filter,
 *           chat modal with auto-reply, video consultation simulation.
 */

/* ══════════════════════════════════════════════════════════
   DOCTORS DATA MODEL
   ══════════════════════════════════════════════════════════ */
const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Wilson',
    specialty: 'Internal Medicine Specialist',
    rating: 4.9,
    reviews: 320,
    experience: '8 years',
    available: true,
    topExpert: true,
    photo: 'assets/doctors/dr-sarah-wilson.png',
    avatarColor: '#3374FF',
    avatarInitial: 'SW',
    description: 'Specializes in internal medicine, chronic disease management, and preventive care.',
    autoReplies: [
      'Hello! I\'ve reviewed your message. Thank you for reaching out.',
      'That sounds concerning. Could you describe the symptoms in more detail?',
      'I recommend scheduling a proper consultation for a thorough evaluation.',
      'This is a common concern. Let me address that for you.',
      'Based on what you\'ve shared, here are some general recommendations to consider.',
    ],
  },
  {
    id: 2,
    name: 'Dr. James Lee',
    specialty: 'General Practitioner',
    rating: 4.8,
    reviews: 210,
    experience: '11 years',
    available: true,
    topExpert: true,
    photo: 'assets/doctors/dr-james-lee.png',
    avatarColor: '#059669',
    avatarInitial: 'JL',
    description: 'Provides comprehensive primary care and health consultation for all age groups.',
    autoReplies: [
      'Good day! How can I assist you today?',
      'Thank you for sharing that. I\'ll look into it carefully.',
      'Could you please provide more details about when it started?',
      'I recommend staying hydrated and getting adequate rest in the meantime.',
      'Let\'s schedule a proper follow-up to monitor your progress.',
    ],
  },
  {
    id: 3,
    name: 'Dr. Aisha Rahman',
    specialty: 'Pediatric Specialist',
    rating: 4.7,
    reviews: 184,
    experience: '9 years',
    available: false,
    topExpert: true,
    photo: 'assets/doctors/dr-aisha-rahman.png',
    avatarColor: '#8B5CF6',
    avatarInitial: 'AR',
    description: 'Expert in child health, growth & development, vaccinations, and pediatric care.',
    autoReplies: [
      'Hello! I\'m currently handling another patient but I\'ll get back to you shortly.',
      'Thank you for your patience. Regarding your child\'s health concern...',
      'That\'s an important question for pediatric care. Let me help you.',
      'I\'ll need a bit more information before I can provide guidance.',
    ],
  },
  {
    id: 4,
    name: 'Dr. Emily Roberts',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 410,
    experience: '14 years',
    available: true,
    topExpert: true,
    photo: 'assets/doctors/dr-emily-roberts.png',
    avatarColor: '#EF4444',
    avatarInitial: 'ER',
    description: 'Expert in heart health, cardiovascular risk assessment, and cardiac rehabilitation.',
    autoReplies: [
      'Hello! I\'m reviewing your message now.',
      'Cardiac symptoms should always be taken seriously. Let\'s discuss.',
      'I\'d recommend monitoring your blood pressure regularly.',
      'Thank you for sharing that. This helps me understand your situation better.',
    ],
  },
  {
    id: 5,
    name: 'Dr. Alex Thompson',
    specialty: 'Dermatologist',
    rating: 4.6,
    reviews: 175,
    experience: '7 years',
    available: true,
    topExpert: false,
    photo: 'assets/doctors/dr-alex-thompson.png',
    avatarColor: '#F59E0B',
    avatarInitial: 'AT',
    description: 'Specializes in skin conditions, cosmetic dermatology, and allergy-related skin issues.',
    autoReplies: [
      'Hi there! What skin concern can I help you with today?',
      'Could you describe the appearance and duration of the condition?',
      'Skin conditions can vary widely. A visual assessment helps a lot.',
      'Thank you for reaching out. I\'ll guide you through next steps.',
    ],
  },
];

/* ══════════════════════════════════════════════════════════
   STATE
   ══════════════════════════════════════════════════════════ */
let selectedConsultationType = 'chat';
let activeFilter             = 'all';
let searchQuery              = '';
let activeChatDoctorId       = null;
let videoCallActive          = false;
let micMuted                 = false;
let camOff                   = false;

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */
function ecToast(msg) {
  const el = document.getElementById('ecToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getChats() {
  try { return JSON.parse(localStorage.getItem('medihub_chats') || '{}'); } catch { return {}; }
}
function saveChats(c) { localStorage.setItem('medihub_chats', JSON.stringify(c)); }

function avatarHTML(doc, clsName, size = 42) {
  const style = `background:${doc.avatarColor};width:${size}px;height:${size}px;`;
  const img = doc.photo
    ? `<img src="${doc.photo}" alt="${doc.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />`
    : '';
  const initial = doc.photo ? '' : doc.avatarInitial;
  return `<div class="${clsName}" style="${style}border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(size * 0.38)}px;font-weight:700;overflow:hidden;flex-shrink:0;">${img}${initial}</div>`;
}

/* ══════════════════════════════════════════════════════════
   CONSULTATION TYPE SELECTION
   ══════════════════════════════════════════════════════════ */
function selectConsultType(type) {
  selectedConsultationType = type;
  document.querySelectorAll('.ec-consult-card').forEach(c => {
    c.classList.toggle('active', c.dataset.type === type);
  });
}

/* ══════════════════════════════════════════════════════════
   DOCTOR RENDERING
   ══════════════════════════════════════════════════════════ */
function getFilteredDoctors() {
  return doctors.filter(d => {
    const matchFilter = activeFilter === 'all' || (activeFilter === 'available' && d.available);
    const q           = searchQuery.toLowerCase();
    const matchSearch = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });
}

function renderDoctors() {
  const list    = document.getElementById('ecDoctorList');
  const noRes   = document.getElementById('ecNoResults');
  const filtered = getFilteredDoctors();

  if (!filtered.length) {
    list.innerHTML = '';
    noRes.classList.add('show');
    return;
  }
  noRes.classList.remove('show');

  list.innerHTML = filtered.map(d => {
    const stars   = '★'.repeat(Math.floor(d.rating)) + (d.rating % 1 >= 0.5 ? '½' : '');
    const avail   = d.available
      ? `<span class="ec-avail-badge available"><span class="ec-avail-dot"></span>Available Now</span>`
      : `<span class="ec-avail-badge unavailable"><span class="ec-avail-dot"></span>Offline</span>`;
    const badge   = d.topExpert
      ? `<span class="ec-expert-badge">⭐ Top Expert</span>`
      : '';
    const dis     = !d.available ? 'disabled' : '';
    const photoEl = `
      <div class="ec-doctor-photo">
        <img src="${d.photo}" alt="${d.name}" onerror="this.parentElement.innerHTML='<div class=ec-doctor-photo-placeholder style=background:${d.avatarColor}>${d.avatarInitial}</div>'" />
      </div>`;

    return `
      <div class="ec-doctor-row" id="doc-row-${d.id}">
        ${photoEl}
        <div class="ec-doctor-info">
          <div class="ec-doctor-name-row">
            <span class="ec-doctor-name">${d.name}</span>
            ${badge}
          </div>
          ${avail}
          <div class="ec-doctor-specialty">${d.specialty}</div>
          <div class="ec-doctor-meta">
            <div class="ec-rating">
              <span class="star">${stars}</span>
              ${d.rating}
            </div>
            <span class="ec-reviews">(${d.reviews} reviews)</span>
            <span class="ec-experience">• ${d.experience} experience</span>
          </div>
          <div class="ec-doctor-desc">${d.description}</div>
        </div>
        <div class="ec-doctor-actions">
          <button class="ec-btn-video" onclick="openVideoModal(${d.id})" ${dis} aria-label="Start video call with ${d.name}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            One-on-One Video Call
          </button>
          <button class="ec-btn-chat" onclick="openChatModal(${d.id})" ${dis} aria-label="Chat with ${d.name}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Chat with Doctor
          </button>
        </div>
      </div>
    `;
  }).join('');
}

/* ══════════════════════════════════════════════════════════
   FILTER & SEARCH
   ══════════════════════════════════════════════════════════ */
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.ec-filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  renderDoctors();
}

function handleSearch(e) {
  searchQuery = e.target.value.trim();
  renderDoctors();
}

/* ══════════════════════════════════════════════════════════
   CHAT MODAL
   ══════════════════════════════════════════════════════════ */
function openChatModal(doctorId) {
  const doc = doctors.find(d => d.id === doctorId);
  if (!doc) return;
  activeChatDoctorId = doctorId;

  // Populate header
  document.getElementById('ecChatDoctorName').textContent    = doc.name;
  document.getElementById('ecChatDoctorRole').textContent    = doc.specialty;
  const avatarEl = document.getElementById('ecChatAvatar');
  avatarEl.style.background = doc.avatarColor;
  avatarEl.innerHTML = `<img src="${doc.photo}" alt="${doc.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />${doc.avatarInitial}`;

  // Load history
  renderChatHistory(doctorId);

  // Show modal
  document.getElementById('ecChatBackdrop').classList.add('open');
  document.getElementById('ecChatInput').focus();
}

function closeChatModal() {
  document.getElementById('ecChatBackdrop').classList.remove('open');
  activeChatDoctorId = null;
}

function renderChatHistory(doctorId) {
  const chats     = getChats();
  const history   = chats[doctorId] || [];
  const container = document.getElementById('ecChatMessages');
  const doc       = doctors.find(d => d.id === doctorId);

  // Seed with doctor greeting if empty
  if (!history.length) {
    history.push({ role: 'doctor', text: `Hello! I'm ${doc.name}. How can I help you today? 😊`, time: now() });
    chats[doctorId] = history;
    saveChats(chats);
  }

  container.innerHTML = history.map(m => `
    <div class="ec-msg ${m.role}">
      <div class="ec-msg-bubble">${m.text}</div>
      <div class="ec-msg-time">${m.time}</div>
    </div>
  `).join('');

  scrollChatToBottom();
}

function scrollChatToBottom() {
  const container = document.getElementById('ecChatMessages');
  if (container) container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById('ecChatInput');
  const text  = input ? input.value.trim() : '';
  if (!text || activeChatDoctorId === null) return;

  const chats   = getChats();
  const history = chats[activeChatDoctorId] || [];
  const doc     = doctors.find(d => d.id === activeChatDoctorId);

  // Add user message
  const userMsg = { role: 'user', text, time: now() };
  history.push(userMsg);
  chats[activeChatDoctorId] = history;
  saveChats(chats);

  // Append to DOM
  const container = document.getElementById('ecChatMessages');
  const userEl    = document.createElement('div');
  userEl.className = 'ec-msg user';
  userEl.innerHTML = `<div class="ec-msg-bubble">${text}</div><div class="ec-msg-time">${userMsg.time}</div>`;
  container.appendChild(userEl);

  input.value = '';
  scrollChatToBottom();

  // Show typing indicator
  const typing = document.getElementById('ecTypingIndicator');
  if (typing) typing.classList.add('show');

  // Auto-reply after delay
  const delay = 1200 + Math.random() * 800;
  setTimeout(() => {
    if (typing) typing.classList.remove('show');

    const replies   = doc.autoReplies;
    const replyText = replies[Math.floor(Math.random() * replies.length)];
    const replyMsg  = { role: 'doctor', text: replyText, time: now() };

    const freshChats    = getChats();
    const freshHistory  = freshChats[activeChatDoctorId] || [];
    freshHistory.push(replyMsg);
    freshChats[activeChatDoctorId] = freshHistory;
    saveChats(freshChats);

    const replyEl = document.createElement('div');
    replyEl.className = 'ec-msg doctor';
    replyEl.innerHTML = `<div class="ec-msg-bubble">${replyText}</div><div class="ec-msg-time">${replyMsg.time}</div>`;
    container.appendChild(replyEl);
    scrollChatToBottom();
  }, delay);
}

/* ══════════════════════════════════════════════════════════
   VIDEO MODAL
   ══════════════════════════════════════════════════════════ */
function openVideoModal(doctorId) {
  const doc = doctors.find(d => d.id === doctorId);
  if (!doc) return;

  document.getElementById('ecVideoDoctorName').textContent    = doc.name;
  document.getElementById('ecVideoDoctorSpecialty').textContent = doc.specialty;
  document.getElementById('ecVideoConsultType').textContent   =
    selectedConsultationType === 'video' ? 'One-on-One Video Call' : 'One-on-One Video Call';

  const avatarEl = document.getElementById('ecVideoAvatar');
  avatarEl.style.background = doc.avatarColor;
  avatarEl.innerHTML = `<img src="${doc.photo}" alt="${doc.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />${doc.avatarInitial}`;

  // Reset controls
  micMuted = false; camOff = false; videoCallActive = false;
  updateVideoControls();
  document.getElementById('ecVideoScreen').style.display = 'none';
  document.getElementById('ecStartCallWrap').style.display = 'block';

  document.getElementById('ecVideoBackdrop').classList.add('open');
}

function closeVideoModal() {
  document.getElementById('ecVideoBackdrop').classList.remove('open');
  videoCallActive = false;
}

function startVideoCall() {
  videoCallActive = true;
  document.getElementById('ecStartCallWrap').style.display = 'none';
  document.getElementById('ecVideoScreen').style.display   = 'block';
  ecToast('📹 Video consultation started!');
}

function toggleMic() {
  micMuted = !micMuted;
  updateVideoControls();
  ecToast(micMuted ? '🔇 Microphone muted' : '🎤 Microphone unmuted');
}

function toggleCam() {
  camOff = !camOff;
  updateVideoControls();
  ecToast(camOff ? '📷 Camera turned off' : '📹 Camera turned on');
}

function updateVideoControls() {
  const micBtn = document.getElementById('ecMicBtn');
  const camBtn = document.getElementById('ecCamBtn');
  if (micBtn) micBtn.classList.toggle('muted',   micMuted);
  if (camBtn) camBtn.classList.toggle('cam-off', camOff);
}

function endVideoCall() {
  ecToast('📴 Video call ended');
  closeVideoModal();
}

/* ══════════════════════════════════════════════════════════
   NAVBAR
   ══════════════════════════════════════════════════════════ */
function initNavbar() {
  const hamburger   = document.getElementById('ecHamburger');
  const mobileNav   = document.getElementById('ecMobileNav');
  const profileBtn  = document.getElementById('ecProfileBtn');
  const profileMenu = document.getElementById('ecProfileMenu');

  if (hamburger && mobileNav) hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', e => { e.stopPropagation(); profileMenu.classList.toggle('open'); });
    document.addEventListener('click', () => profileMenu.classList.remove('open'));
  }

  const doLogout = () => {
    if (typeof logoutUser === 'function') logoutUser();
    else {
      localStorage.removeItem('medihub_isLoggedIn');
      localStorage.removeItem('medihub_currentUser');
      window.location.href = 'index.html';
    }
  };
  const logoutBtn       = document.getElementById('ecLogoutBtn');
  const mobileLogoutBtn = document.getElementById('ecMobileLogout');
  if (logoutBtn)       logoutBtn.addEventListener('click', doLogout);
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', doLogout);
}

/* ══════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderDoctors();
  initNavbar();

  // Consultation type cards
  document.querySelectorAll('.ec-consult-card').forEach(card => {
    card.addEventListener('click', () => selectConsultType(card.dataset.type));
  });

  // Filter buttons
  document.querySelectorAll('.ec-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter));
  });

  // Search input
  const searchEl = document.getElementById('ecSearchInput');
  if (searchEl) searchEl.addEventListener('input', handleSearch);

  // Chat: send on Enter
  const chatInput = document.getElementById('ecChatInput');
  if (chatInput) chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });
});
