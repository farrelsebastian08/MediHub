/**
 * js/emergency.js
 * Emergency Overlay System — MediHub
 * Manages a modal overlay on top of the current page.
 */

// ── State ───────────────────────────────────────────────────
let countdownInterval = null;

// ── Open / Close Overlay ────────────────────────────────────
function openEmergencyRequest() {
  const overlay = document.getElementById('emergencyOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent background scroll
  showScreen('em-screen-request');
  resetCountdown();
}

function closeEmergencyOverlay() {
  const overlay = document.getElementById('emergencyOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  clearInterval(countdownInterval);
  countdownInterval = null;
}

// ── Screen Switching ────────────────────────────────────────
function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll('.em-screen').forEach(s => s.classList.remove('active'));
  // Show target screen
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');
}

// ── Emergency Flow ───────────────────────────────────────────
function activateEmergencyCall() {
  showScreen('em-screen-active');
  startCountdown();
}

function showCancelConfirm() {
  showScreen('em-screen-cancel');
}

function keepRequest() {
  // Return to active screen
  showScreen('em-screen-active');
}

function cancelEmergencyRequest() {
  clearInterval(countdownInterval);
  countdownInterval = null;
  closeEmergencyOverlay();
  // Reset all screens to initial state
  showScreen('em-screen-request');
}

// ── Countdown Timer ──────────────────────────────────────────
function resetCountdown() {
  clearInterval(countdownInterval);
  countdownInterval = null;
  document.querySelectorAll('.countdown-timer').forEach(el => el.textContent = '20');
}

function startCountdown() {
  clearInterval(countdownInterval);
  let seconds = 20;
  document.querySelectorAll('.countdown-timer').forEach(el => el.textContent = seconds);

  countdownInterval = setInterval(() => {
    seconds--;
    document.querySelectorAll('.countdown-timer').forEach(el => el.textContent = seconds);

    if (seconds <= 0) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      // Disable cancel button once timer expires
      document.querySelectorAll('.btn-cancel-action').forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.4';
        btn.style.cursor = 'not-allowed';
      });
    }
  }, 1000);
}

// ── Event Listeners ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // All emergency trigger buttons (navbar, banner, etc.)
  document.querySelectorAll('[data-emergency-trigger]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openEmergencyRequest();
    });
  });

  // Close when clicking the backdrop
  const backdrop = document.getElementById('emBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeEmergencyOverlay);
  }

  // ESC key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEmergencyOverlay();
  });
});
