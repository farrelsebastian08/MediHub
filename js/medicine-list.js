/**
 * js/medicine-list.js
 * Medicine List Page — MediHub
 * Handles rendering of medicine cards and dynamic detail section.
 */

/* ══════════════════════════════════════════════════════════
   DATA MODEL
   All 10 medicine items — detail fields left empty for you to fill.
   Images reference assets/medicines/<filename>.
   ══════════════════════════════════════════════════════════ */
const medicines = [
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    category: 'Pain Relief',
    badgeClass: 'ml-badge-pain',
    dosage: '500 mg Tablet',
    description: 'Relieves pain and reduces fever',
    image: 'assets/medicines/paracetamol.png',
    genericName: 'Acetaminophen',
    medicineType: 'Analgesic and antipyretic',
    detailDosage: 'Adults: 500mg - 1000mg every 4-6 hours (Max: 4000mg/day).',
    availableForms: 'Tablet, Syrup, Drops, Suppository',
    manufacture: 'Various Generics',
    prescriptionRequired: 'No',
    uses: 'Used to treat mild to moderate pain (from headaches, menstrual periods, toothaches, backaches, osteoarthritis, or cold/flu aches and pains) and to reduce fever.',
    howToUse: 'Take with or without food. Swallow tablets whole with a glass of water. Do not crush or chew extended-release tablets.',
    sideEffects: ['Nausea, stomach pain, or loss of appetite', 'Dark urine, clay-colored stools', 'Jaundice (yellowing of the skin or eyes)'],
    warnings: ['Do not exceed the maximum daily dose as it may cause severe liver damage.', 'Avoid alcohol while taking this medication.', 'Consult a doctor if pain lasts more than 10 days or fever lasts more than 3 days.'],
    storage: ['Store at room temperature between 20-25°C (68-77°F).', 'Keep away from moisture and heat.', 'Keep out of reach of children.'],
  },
  {
    id: 'ibuprofen',
    name: 'Ibuprofen',
    category: 'Pain Relief',
    badgeClass: 'ml-badge-pain',
    dosage: '400 mg Tablet',
    description: 'Relieves pain and fever',
    image: 'assets/medicines/ibuprofen.png',
    genericName: 'Ibuprofen',
    medicineType: 'Nonsteroidal anti-inflammatory drug (NSAID)',
    detailDosage: 'Adults: 200mg - 400mg every 4-6 hours (Max: 1200mg/day over-the-counter, 3200mg/day prescribed).',
    availableForms: 'Tablet, Capsule, Liquid suspension',
    manufacture: 'Various Generics',
    prescriptionRequired: 'No (for lower doses)',
    uses: 'Used to reduce fever and treat pain or inflammation caused by many conditions such as headache, toothache, back pain, arthritis, menstrual cramps, or minor injury.',
    howToUse: 'Take with food or milk to prevent stomach upset. Drink a full glass of water with each dose.',
    sideEffects: ['Upset stomach, mild heartburn, nausea, vomiting', 'Bloating, gas, diarrhea, constipation', 'Dizziness, headache, nervousness'],
    warnings: ['May increase your risk of fatal heart attack or stroke.', 'Can cause stomach or intestinal bleeding.', 'Do not use just before or after heart bypass surgery.'],
    storage: ['Store at room temperature away from moisture and heat.', 'Do not allow the liquid medicine to freeze.'],
  },
  {
    id: 'amoxicillin',
    name: 'Amoxicillin',
    category: 'Antibiotic',
    badgeClass: 'ml-badge-antibiotic',
    dosage: '500 mg Tablet',
    description: 'Used to treat bacterial infection',
    image: 'assets/medicines/amoxicillin.png',
    genericName: 'Amoxicillin',
    medicineType: 'Penicillin-type antibiotic',
    detailDosage: 'Adults: 250mg - 500mg every 8 hours or 500mg - 875mg every 12 hours.',
    availableForms: 'Tablet, Capsule, Chewable tablet, Liquid suspension',
    manufacture: 'Various Generics',
    prescriptionRequired: 'Yes',
    uses: 'Used to treat a wide variety of bacterial infections, including middle ear infections, strep throat, pneumonia, skin infections, and urinary tract infections.',
    howToUse: 'Take this medication by mouth with or without food as directed by your doctor. Finish the entire course of medication even if symptoms disappear.',
    sideEffects: ['Nausea, vomiting, diarrhea', 'Rash or itching', 'Vaginal yeast infection'],
    warnings: ['Do not use if you are allergic to penicillin.', 'May make birth control pills less effective.', 'Seek emergency medical help if you have signs of an allergic reaction.'],
    storage: ['Store capsules/tablets at room temperature away from moisture, heat, and light.', 'Liquid suspension may be stored in a refrigerator but do not freeze. Throw away unused liquid after 14 days.'],
  },
  {
    id: 'cetirizine',
    name: 'Cetirizine',
    category: 'Antihistamine',
    badgeClass: 'ml-badge-antihistamine',
    dosage: '10 mg Tablet',
    description: 'Relieves allergy symptoms',
    image: 'assets/medicines/cetirizine.png',
    genericName: 'Cetirizine Hydrochloride',
    medicineType: 'Second-generation antihistamine',
    detailDosage: 'Adults and children over 6 years: 5mg - 10mg once daily.',
    availableForms: 'Tablet, Chewable tablet, Syrup',
    manufacture: 'Various Generics',
    prescriptionRequired: 'No',
    uses: 'Temporarily relieves symptoms due to hay fever or other upper respiratory allergies: runny nose, sneezing, itchy/watery eyes, itching of the nose or throat.',
    howToUse: 'Take with or without food. Chew the chewable tablet well before swallowing. Measure the liquid medicine carefully.',
    sideEffects: ['Drowsiness or tiredness', 'Dry mouth', 'Stomach pain (especially in children)'],
    warnings: ['May cause drowsiness; use caution when driving or operating machinery.', 'Avoid alcohol consumption as it can increase drowsiness.', 'Talk to your doctor before using if you have liver or kidney disease.'],
    storage: ['Store at room temperature between 20-25°C (68-77°F).', 'Protect from direct sunlight and moisture.'],
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    category: 'Vitamin',
    badgeClass: 'ml-badge-vitamin',
    dosage: '500 mg Tablet',
    description: 'Helps to boost immune systems',
    image: 'assets/medicines/vitamin-c.png',
    genericName: 'Ascorbic Acid',
    medicineType: 'Dietary supplement',
    detailDosage: 'Adults: 500mg - 1000mg daily. Upper limit is 2000mg/day.',
    availableForms: 'Tablet, Chewable tablet, Effervescent tablet, Gummies, Powder',
    manufacture: 'Various Generics / Supplement Brands',
    prescriptionRequired: 'No',
    uses: 'Used to prevent or treat low levels of vitamin C in people who do not get enough of the vitamin from their diets. Helps maintain the health of skin, cartilage, teeth, bone, and blood vessels.',
    howToUse: 'Take by mouth with or without food. If using chewable tablets, chew thoroughly before swallowing. Dissolve effervescent tablets in a glass of water.',
    sideEffects: ['Diarrhea, nausea, vomiting', 'Heartburn, stomach cramps', 'Headache'],
    warnings: ['High doses may increase the risk of kidney stones.', 'If you have diabetes, vitamin C supplements might interfere with certain blood glucose tests.', 'Consult your doctor if you are pregnant or breastfeeding.'],
    storage: ['Store at room temperature away from moisture and heat.', 'Keep bottle tightly closed.'],
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol',
    category: 'Inhaler',
    badgeClass: 'ml-badge-inhaler',
    dosage: '100 mcg Inhaler',
    description: 'Relieves asthma symptoms',
    image: 'assets/medicines/salbutamol.png',
    genericName: 'Albuterol / Salbutamol',
    medicineType: 'Bronchodilator',
    detailDosage: 'Adults: 1-2 puffs as needed for symptom relief, up to a maximum of 8 puffs per day.',
    availableForms: 'Inhaler (MDI), Nebulizer solution, Tablet, Syrup',
    manufacture: 'Various Generics',
    prescriptionRequired: 'Yes',
    uses: 'Used to treat or prevent bronchospasm in people with reversible obstructive airway disease. Also used to prevent exercise-induced bronchospasm.',
    howToUse: 'Shake the inhaler well before each spray. Breathe out fully, put the mouthpiece into your mouth, and breathe in slowly while pressing down on the canister. Hold your breath for 10 seconds.',
    sideEffects: ['Shakiness (tremor) in the legs, arms, hands, or feet', 'Fast, irregular, pounding, or racing heartbeat', 'Nervousness, headache, dizziness'],
    warnings: ['Seek immediate medical attention if your breathing problems get worse quickly.', 'Do not use more than the recommended dose.', 'Prime the inhaler before using it for the first time or if it has not been used for more than 2 weeks.'],
    storage: ['Store at room temperature away from moisture, heat, and direct sunlight.', 'Do not puncture the canister or expose it to high heat, as it may burst.'],
  },
  {
    id: 'metformin',
    name: 'Metformin',
    category: 'Diabetes',
    badgeClass: 'ml-badge-diabetes',
    dosage: '500 mg Tablet',
    description: 'Help controls blood sugar levels',
    image: 'assets/medicines/metformin.png',
    genericName: 'Metformin Hydrochloride',
    medicineType: 'Biguanide antidiabetic',
    detailDosage: 'Adults: Initially 500mg twice a day or 850mg once a day with meals. Dose may be gradually increased by your doctor.',
    availableForms: 'Tablet, Extended-release tablet, Oral solution',
    manufacture: 'Various Generics',
    prescriptionRequired: 'Yes',
    uses: 'Used together with diet and exercise to improve blood sugar control in adults with type 2 diabetes mellitus.',
    howToUse: 'Take with a meal to reduce stomach upset. Swallow extended-release tablets whole; do not crush, chew, or break them.',
    sideEffects: ['Nausea, vomiting, stomach upset, diarrhea', 'Metallic taste in the mouth', 'Weakness or lack of energy'],
    warnings: ['Rarely, may cause a serious condition called lactic acidosis. Seek emergency help if you have unusual muscle pain, trouble breathing, stomach pain, dizziness, or feel cold.', 'Inform your doctor if you need to have any type of x-ray or CT scan using a dye injected into your veins.', 'Avoid drinking alcohol excessively.'],
    storage: ['Store at room temperature between 20-25°C (68-77°F).', 'Protect from light and moisture.'],
  },
  {
    id: 'aspirin',
    name: 'Aspirin',
    category: 'Pain Relief',
    badgeClass: 'ml-badge-pain',
    dosage: '300 mg Tablet',
    description: 'Relieves pain and reduces inflammation',
    image: 'assets/medicines/aspirin.png',
    genericName: 'Acetylsalicylic Acid (ASA)',
    medicineType: 'Nonsteroidal anti-inflammatory drug (NSAID) and blood thinner',
    detailDosage: 'For pain/fever: 300mg - 650mg every 4-6 hours. For heart attack prevention: 75mg - 100mg daily (as prescribed).',
    availableForms: 'Tablet, Chewable tablet, Enteric-coated tablet',
    manufacture: 'Various Generics',
    prescriptionRequired: 'No (for lower doses)',
    uses: 'Used to treat pain, and reduce fever or inflammation. It is sometimes used to treat or prevent heart attacks, strokes, and chest pain (angina).',
    howToUse: 'Take with food or a full glass of water to reduce stomach irritation. Do not crush or chew enteric-coated tablets.',
    sideEffects: ['Upset stomach, heartburn', 'Drowsiness or mild headache', 'Easy bruising or bleeding'],
    warnings: ['Do not give this medication to children or teenagers with a fever, flu symptoms, or chickenpox due to the risk of Reye\'s syndrome.', 'May cause severe stomach bleeding.', 'Stop using and call your doctor if you experience ringing in your ears or hearing loss.'],
    storage: ['Store at room temperature away from moisture and heat.', 'Discard if the medicine has a strong vinegar-like odor.'],
  },
  {
    id: 'loratadine',
    name: 'Loratadine',
    category: 'Antihistamine',
    badgeClass: 'ml-badge-antihistamine',
    dosage: '10 mg Tablet',
    description: 'Relieves allergy symptoms',
    image: 'assets/medicines/loratadine.png',
    genericName: 'Loratadine',
    medicineType: 'Second-generation antihistamine',
    detailDosage: 'Adults and children over 6 years: 10mg once daily.',
    availableForms: 'Tablet, Chewable tablet, Orally disintegrating tablet, Syrup',
    manufacture: 'Various Generics',
    prescriptionRequired: 'No',
    uses: 'Used to treat sneezing, runny nose, watery eyes, hives, skin rash, itching, and other cold or allergy symptoms.',
    howToUse: 'Take by mouth with or without food. Let the rapidly disintegrating tablet dissolve on your tongue without chewing.',
    sideEffects: ['Headache', 'Feeling tired or drowsy', 'Stomach pain, vomiting, dry mouth'],
    warnings: ['Usually does not cause drowsiness, but use caution before driving or operating heavy machinery until you know how it affects you.', 'Ask a doctor before use if you have liver or kidney disease.', 'Do not use more than one antihistamine medication at the same time.'],
    storage: ['Store at room temperature between 20-25°C (68-77°F).', 'Keep in a dry place, away from direct heat and sunlight.'],
  },
  {
    id: 'azithromycin',
    name: 'Azithromycin',
    category: 'Antibiotic',
    badgeClass: 'ml-badge-antibiotic',
    dosage: '500 mg Tablet',
    description: 'Used to treat bacterial infection',
    image: 'assets/medicines/azithromycin.png',
    genericName: 'Azithromycin',
    medicineType: 'Macrolide antibiotic',
    detailDosage: 'Adults: Usually 500mg on day 1, followed by 250mg on days 2 through 5. Dosage varies depending on the infection.',
    availableForms: 'Tablet, Oral suspension, Eye drops, Injection',
    manufacture: 'Various Generics',
    prescriptionRequired: 'Yes',
    uses: 'Used to treat certain bacterial infections, such as bronchitis; pneumonia; sexually transmitted diseases (STD); and infections of the ears, lungs, sinuses, skin, throat, and reproductive organs.',
    howToUse: 'Take with or without food. Swallow tablets whole. For liquid suspension, shake well before use and measure with a proper dosing syringe. Complete the full prescribed length of therapy.',
    sideEffects: ['Diarrhea, nausea, vomiting, stomach pain', 'Headache', 'Dizziness, tiredness'],
    warnings: ['Do not take antacids that contain aluminum or magnesium within 2 hours before or after taking azithromycin.', 'May cause a serious heart rhythm problem (QT prolongation) in some patients.', 'Seek emergency help if you experience a severe allergic reaction or severe skin rash.'],
    storage: ['Store tablets and dry powder at room temperature away from moisture and heat.', 'Throw away any unused liquid medicine after 10 days. It does not need to be refrigerated.'],
  },
];

/* ══════════════════════════════════════════════════════════
   STATE
   ══════════════════════════════════════════════════════════ */
let activeMedicineId = null;
let currentList = [...medicines]; // supports search filtering

/* ══════════════════════════════════════════════════════════
   RENDER: Medicine Card Grid
   ══════════════════════════════════════════════════════════ */
function renderMedicineGrid(list) {
  const grid = document.getElementById('mlGrid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '<p style="color:#6B7280;font-size:14px;grid-column:1/-1;text-align:center;padding:32px 0;">No medicines found.</p>';
    return;
  }

  grid.innerHTML = list.map(med => `
    <div
      class="ml-card${activeMedicineId === med.id ? ' active' : ''}"
      id="ml-card-${med.id}"
      onclick="showDetail('${med.id}')"
      role="button"
      tabindex="0"
      aria-label="View details for ${med.name}"
      onkeydown="if(event.key==='Enter')showDetail('${med.id}')"
    >
      <div class="ml-card-img-wrap">
        <img
          src="${med.image}"
          alt="${med.name}"
          onerror="this.style.display='none';this.parentElement.style.background='#E2E8F0';"
        />
      </div>
      <div class="ml-card-name-row">
        <span class="ml-card-name">${med.name}</span>
        <span class="ml-badge ${med.badgeClass}">${med.category}</span>
      </div>
      <p class="ml-card-dosage">${med.dosage}</p>
      <p class="ml-card-desc">${med.description}</p>
      <div class="ml-card-footer">
        <button class="ml-card-view-btn" onclick="event.stopPropagation();showDetail('${med.id}')">
          View Details
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════════════════════
   RENDER: Medicine Detail Section
   ══════════════════════════════════════════════════════════ */
function renderDetail(med) {
  const section = document.getElementById('mlDetailSection');
  if (!section) return;

  // Helpers
  const val = v => (v && v.trim()) ? v : '<span style="color:#9CA3AF;font-style:italic;">—</span>';
  const list = arr => (arr && arr.length > 0)
    ? `<ul>${arr.map(i => `<li>${i}</li>`).join('')}</ul>`
    : '<span style="color:#9CA3AF;font-style:italic;">—</span>';

  document.getElementById('mlDetailName').textContent = med.name;

  document.getElementById('mlDetailContent').innerHTML = `
    <!-- LEFT: Image -->
    <div class="ml-detail-img-col">
      <img
        src="${med.image}"
        alt="${med.name}"
        onerror="this.style.display='none';this.parentElement.style.background='#E2E8F0';"
      />
    </div>

    <!-- MIDDLE: Info table -->
    <div class="ml-detail-info-col">
      <div class="ml-info-row">
        <span class="ml-info-label">Generic Name</span>
        <span class="ml-info-value">${val(med.genericName)}</span>
      </div>
      <div class="ml-info-row">
        <span class="ml-info-label">Medicine Type</span>
        <span class="ml-info-value">${val(med.medicineType)}</span>
      </div>
      <div class="ml-info-row">
        <span class="ml-info-label">Dosage</span>
        <span class="ml-info-value">${val(med.detailDosage)}</span>
      </div>
      <div class="ml-info-row">
        <span class="ml-info-label">Available Forms</span>
        <span class="ml-info-value">${val(med.availableForms)}</span>
      </div>
      <div class="ml-info-row">
        <span class="ml-info-label">Manufacture</span>
        <span class="ml-info-value">${val(med.manufacture)}</span>
      </div>
      <div class="ml-info-row">
        <span class="ml-info-label">Prescription Required</span>
        <span class="ml-info-value">${val(med.prescriptionRequired)}</span>
      </div>
    </div>

    <!-- RIGHT: Text sections -->
    <div class="ml-detail-text-col">
      <div class="ml-detail-text-block">
        <p class="ml-detail-text-title">Uses</p>
        <div class="ml-detail-text-content">${val(med.uses)}</div>
      </div>
      <div class="ml-detail-text-block">
        <p class="ml-detail-text-title">How to use</p>
        <div class="ml-detail-text-content">${val(med.howToUse)}</div>
      </div>
      <div class="ml-detail-text-block">
        <p class="ml-detail-text-title">Side Effects</p>
        <div class="ml-detail-text-content">${list(med.sideEffects)}</div>
      </div>
    </div>

    <!-- FAR RIGHT: Alerts -->
    <div class="ml-detail-alerts-col">
      <!-- Warnings -->
      <div class="ml-alert-box ml-alert-warn">
        <div class="ml-alert-box-header">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Warnings
        </div>
        <div class="ml-alert-box-body">${list(med.warnings)}</div>
      </div>
      <!-- Storage -->
      <div class="ml-alert-box ml-alert-storage">
        <div class="ml-alert-box-header">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          Storage
        </div>
        <div class="ml-alert-box-body">${list(med.storage)}</div>
      </div>
    </div>
  `;

  // Show detail section
  section.classList.add('visible');
}

/* ══════════════════════════════════════════════════════════
   SHOW DETAIL: triggered by clicking a card
   ══════════════════════════════════════════════════════════ */
function showDetail(medicineId) {
  const med = medicines.find(m => m.id === medicineId);
  if (!med) return;

  // Update active card state
  document.querySelectorAll('.ml-card').forEach(card => card.classList.remove('active'));
  const activeCard = document.getElementById(`ml-card-${medicineId}`);
  if (activeCard) activeCard.classList.add('active');

  activeMedicineId = medicineId;

  // Render detail section
  renderDetail(med);

  // Smooth scroll to detail
  const section = document.getElementById('mlDetailSection');
  if (section) {
    setTimeout(() => {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }
}

/* ══════════════════════════════════════════════════════════
   SEARCH FUNCTIONALITY
   ══════════════════════════════════════════════════════════ */
function handleSearch() {
  const input = document.getElementById('mlSearchInput');
  if (!input) return;
  const query = input.value.trim().toLowerCase();

  currentList = query
    ? medicines.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.category.toLowerCase().includes(query) ||
        m.dosage.toLowerCase().includes(query)
      )
    : [...medicines];

  // Reset active state when searching
  activeMedicineId = null;
  document.getElementById('mlDetailSection').classList.remove('visible');

  renderMedicineGrid(currentList);
  updateCount();
}

function updateCount() {
  const countEl = document.getElementById('mlCount');
  if (countEl) {
    const total = currentList.length;
    const showing = Math.min(total, 10);
    countEl.textContent = total > 0
      ? `Showing 1–${showing} of ${total} medicines`
      : 'No medicines found';
  }
}

/* ══════════════════════════════════════════════════════════
   NAVBAR: Hamburger + Profile Dropdown
   ══════════════════════════════════════════════════════════ */
function initNavbar() {
  // Hamburger toggle
  const hamburger = document.getElementById('mlHamburger');
  const mobileNav = document.getElementById('mlMobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  // Profile dropdown
  const profileBtn = document.getElementById('mlProfileBtn');
  const profileMenu = document.getElementById('mlProfileMenu');

  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      profileMenu.classList.remove('open');
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('mlLogoutBtn');
  const mobileLogout = document.getElementById('mlMobileLogout');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (typeof logoutUser === 'function') logoutUser();
      else { localStorage.clear(); window.location.href = 'index.html'; }
    });
  }

  if (mobileLogout) {
    mobileLogout.addEventListener('click', () => {
      if (typeof logoutUser === 'function') logoutUser();
      else { localStorage.clear(); window.location.href = 'index.html'; }
    });
  }
}

/* ══════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Render medicine cards
  renderMedicineGrid(medicines);
  updateCount();

  // Init navbar
  initNavbar();

  // Search input — Enter key
  const searchInput = document.getElementById('mlSearchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }
});
