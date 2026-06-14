/**
 * auth.js — MediHub Authentication Module
 * Uses localStorage for user storage and session management.
 * No frameworks. Pure Vanilla JavaScript.
 */

/* ── Storage Keys ── */
const USERS_KEY    = 'medihub_users';
const SESSION_KEY  = 'medihub_isLoggedIn';
const USER_KEY     = 'medihub_currentUser';

/* ────────────────────────────────────────────────────────────
   1. Validation Helpers
   ──────────────────────────────────────────────────────────── */

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {boolean}
 */
function validateEmail(email) {
  // Must match: localpart@domain.tld
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return re.test(String(email).toLowerCase().trim());
}

/**
 * Validates a password against the strength policy:
 *  - Minimum 8 characters
 *  - At least one uppercase letter
 *  - At least one lowercase letter
 *  - At least one digit
 * @param {string} password
 * @returns {boolean}
 */
function validatePassword(password) {
  if (!password || password.length < 8)     return false;
  if (!/[A-Z]/.test(password))              return false;
  if (!/[a-z]/.test(password))              return false;
  if (!/[0-9]/.test(password))              return false;
  return true;
}

/* ────────────────────────────────────────────────────────────
   2. Storage Helpers
   ──────────────────────────────────────────────────────────── */

/**
 * Returns the stored users array from localStorage.
 * @returns {Array}
 */
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * Persists the users array to localStorage.
 * @param {Array} users
 */
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/* ────────────────────────────────────────────────────────────
   3. Auth Actions
   ──────────────────────────────────────────────────────────── */

/**
 * Registers a new user.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, message: string }}
 */
function registerUser(email, password) {
  const users = getUsers();
  const normalised = email.trim().toLowerCase();

  // Check duplicate
  if (users.find(u => u.email === normalised)) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  const newUser = {
    id:        Date.now(),
    email:     normalised,
    password:  password,           // plain-text — demo only
    name:      normalised.split('@')[0],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  // Auto-login after registration
  localStorage.setItem(SESSION_KEY, 'true');
  localStorage.setItem(USER_KEY, JSON.stringify(newUser));

  return { success: true, message: 'Account created successfully!' };
}

/**
 * Attempts to log in an existing user.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, message: string }}
 */
function loginUser(email, password) {
  const users      = getUsers();
  const normalised = email.trim().toLowerCase();
  const user       = users.find(u => u.email === normalised && u.password === password);

  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }

  localStorage.setItem(SESSION_KEY, 'true');
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return { success: true, message: 'Login successful!' };
}

/**
 * Logs out the current user by clearing session keys.
 */
function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(USER_KEY);
  window.location.href = 'index.html';
}

/**
 * Returns true when the user is authenticated.
 * @returns {boolean}
 */
function checkAuthState() {
  return localStorage.getItem(SESSION_KEY) === 'true';
}

/**
 * Returns the current logged-in user object, or null.
 * @returns {Object|null}
 */
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

/* ────────────────────────────────────────────────────────────
   4. Navbar State Manager
   ──────────────────────────────────────────────────────────── */

/**
 * Updates the navbar to reflect the current auth state.
 * Called on every page load.
 */
function updateNavbar() {
  const isLoggedIn   = checkAuthState();
  const guestActions = document.getElementById('guestActions');
  const authActions  = document.getElementById('authActions');

  if (guestActions) guestActions.style.display = isLoggedIn ? 'none' : 'flex';
  if (authActions)  authActions.style.display  = isLoggedIn ? 'flex' : 'none';

  // Fill profile display name
  if (isLoggedIn) {
    const user = getCurrentUser();
    const nameEl = document.getElementById('profileName');
    const initEl = document.getElementById('profileInitial');
    if (user && nameEl)  nameEl.textContent  = user.name;
    if (user && initEl)  initEl.textContent  = user.name.charAt(0).toUpperCase();
  }
}

/* ────────────────────────────────────────────────────────────
   5. UI Helper — Field Error Display
   ──────────────────────────────────────────────────────────── */

/**
 * Shows an error under a field.
 * @param {HTMLElement} field  - The input element
 * @param {string}      msg    - The error message
 */
function showFieldError(field, msg) {
  field.classList.add('error');
  // .error-msg is always the next sibling of .input-wrapper inside .form-group
  const wrapper = field.closest('.input-wrapper');
  const errEl   = wrapper ? wrapper.nextElementSibling : field.nextElementSibling;
  if (errEl && errEl.classList.contains('error-msg')) {
    errEl.textContent = msg;
    errEl.classList.add('visible');
  }
}

/**
 * Clears the error state on a field.
 * @param {HTMLElement} field
 */
function clearFieldError(field) {
  field.classList.remove('error');
  const wrapper = field.closest('.input-wrapper');
  const errEl   = wrapper ? wrapper.nextElementSibling : field.nextElementSibling;
  if (errEl && errEl.classList.contains('error-msg')) {
    errEl.textContent = '';
    errEl.classList.remove('visible');
  }
}

/**
 * Shows or hides a top-level alert banner.
 * @param {string}  id      - element id
 * @param {string}  type    - 'danger' | 'success'
 * @param {string}  message
 */
function showAlert(id, type, message) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert alert-${type} visible`;
  el.textContent = message;
}

function hideAlert(id) {
  const el = document.getElementById(id);
  if (el) { el.className = 'alert'; el.textContent = ''; }
}

/* ────────────────────────────────────────────────────────────
   6. Register Form Handler
   ──────────────────────────────────────────────────────────── */

function initRegisterForm() {
  const form        = document.getElementById('registerForm');
  if (!form) return;

  const emailInput  = document.getElementById('regEmail');
  const passInput   = document.getElementById('regPassword');
  const confInput   = document.getElementById('regConfirm');

  // Real-time clear on change
  [emailInput, passInput, confInput].forEach(el => {
    if (el) el.addEventListener('input', () => clearFieldError(el));
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    hideAlert('formAlert');

    const email    = emailInput.value.trim();
    const password = passInput.value;
    const confirm  = confInput.value;
    let   isValid  = true;

    // Email
    if (!validateEmail(email)) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      isValid = false;
    }

    // Password
    if (!validatePassword(password)) {
      showFieldError(passInput,
        'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number.');
      isValid = false;
    }

    // Confirm
    if (password !== confirm) {
      showFieldError(confInput, 'Passwords do not match.');
      isValid = false;
    }

    if (!isValid) return;

    const result = registerUser(email, password);
    if (result.success) {
      showAlert('formAlert', 'success', 'Account created! Redirecting…');
      setTimeout(() => { window.location.href = 'home.html'; }, 800);
    } else {
      showAlert('formAlert', 'danger', result.message);
    }
  });
}

/* ────────────────────────────────────────────────────────────
   7. Login Form Handler
   ──────────────────────────────────────────────────────────── */

function initLoginForm() {
  const form       = document.getElementById('loginForm');
  if (!form) return;

  const emailInput = document.getElementById('loginEmail');
  const passInput  = document.getElementById('loginPassword');

  [emailInput, passInput].forEach(el => {
    if (el) el.addEventListener('input', () => clearFieldError(el));
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    hideAlert('formAlert');

    const email    = emailInput.value.trim();
    const password = passInput.value;
    let   isValid  = true;

    if (!validateEmail(email)) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      isValid = false;
    }

    if (!password) {
      showFieldError(passInput, 'Please enter your password.');
      isValid = false;
    }

    if (!isValid) return;

    const result = loginUser(email, password);
    if (result.success) {
      showAlert('formAlert', 'success', 'Login successful! Redirecting…');
      setTimeout(() => { window.location.href = 'home.html'; }, 800);
    } else {
      showAlert('formAlert', 'danger', result.message);
    }
  });
}

/* ────────────────────────────────────────────────────────────
   8. Password Toggle
   ──────────────────────────────────────────────────────────── */

function initPasswordToggles() {
  document.querySelectorAll('[data-toggle-password]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      const input    = document.getElementById(targetId);
      if (!input) return;

      const isText = input.type === 'text';
      input.type   = isText ? 'password' : 'text';

      // Swap icon
      btn.innerHTML = isText
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
    });
  });
}

/* ────────────────────────────────────────────────────────────
   9. Profile Dropdown Toggle
   ──────────────────────────────────────────────────────────── */

function initDropdown() {
  const btn  = document.getElementById('profileDropdownBtn');
  const menu = document.getElementById('profileDropdownMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.toggle('open');
  });

  document.addEventListener('click', () => menu.classList.remove('open'));

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', logoutUser);
}

/* ────────────────────────────────────────────────────────────
   10. Hamburger Mobile Nav Toggle
   ──────────────────────────────────────────────────────────── */

function initHamburger() {
  const btn     = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (!btn || !mobileNav) return;

  btn.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
}

/* ────────────────────────────────────────────────────────────
   11. Social Buttons Dummy Handler
   ──────────────────────────────────────────────────────────── */

function initSocialButtons() {
  const btnIds = ['googleRegisterBtn', 'appleRegisterBtn', 'googleLoginBtn', 'appleLoginBtn'];
  btnIds.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => {
        // Dummy logic: bypass actual auth and just log them in
        localStorage.setItem(SESSION_KEY, 'true');
        localStorage.setItem(USER_KEY, JSON.stringify({
          id: Date.now(),
          email: 'social@example.com',
          name: 'Social User'
        }));
        window.location.href = 'home.html';
      });
    }
  });
}

/* ────────────────────────────────────────────────────────────
   12. Page Init — runs on every page
   ──────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  updateNavbar();
  initPasswordToggles();
  initDropdown();
  initHamburger();
  initRegisterForm();
  initLoginForm();
  initSocialButtons();
});
