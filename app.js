let currentCard = 1;
const totalCards = 6;
let submitted = false;

function updateWizardUI() {
  document.querySelectorAll('.wizard-card').forEach(card => {
    card.classList.remove('active');
  });

  const activeCard = document.querySelector(`.wizard-card[data-step="${currentCard}"]`);
  if (activeCard) activeCard.classList.add('active');

  const progressFill = document.getElementById('progressFill');
  if (progressFill) {
    progressFill.style.width = `${(currentCard / totalCards) * 100}%`;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextCard(step) {
  if (step === 1) {
    const nameInput = document.getElementById('fullName');
    if (!nameInput.value.trim()) {
      nameInput.focus();
      nameInput.reportValidity();
      return;
    }
  }

  if (currentCard < totalCards) {
    currentCard++;
    updateWizardUI();
  }
}

function prevCard(step) {
  if (currentCard > 1) {
    currentCard--;
    updateWizardUI();
  }
}

// ===============================================================
// STAR RATINGS — fills all stars up to the selected value
// Maps directly to the hidden input (1–5) for Google Form
// ===============================================================
document.querySelectorAll('.star-row').forEach(row => {
  const hiddenInput = row.querySelector('input[type="hidden"]');
  const buttons = Array.from(row.querySelectorAll('.star-btn'));

  // Helper: reset all stars in this row to empty state
  function resetStars() {
    buttons.forEach(b => {
      b.classList.remove('filled', 'selected');
    });
  }

  // Helper: fill stars up to index i (0-based)
  function fillUpTo(index) {
    buttons.forEach((b, i) => {
      if (i <= index) {
        b.classList.add('filled');
      } else {
        b.classList.remove('filled');
      }
    });
  }

  // Hover: preview fill
  buttons.forEach((btn, idx) => {
    btn.addEventListener('mouseenter', () => {
      resetStars();
      fillUpTo(idx);
    });
  });

  // Mouse leaves row: restore to saved selection
  row.addEventListener('mouseleave', () => {
    const savedVal = hiddenInput.value;
    resetStars();
    if (savedVal) {
      const savedIdx = parseInt(savedVal, 10) - 1;
      fillUpTo(savedIdx);
      buttons[savedIdx].classList.add('selected');
    }
  });

  // Click: commit selection, update hidden input
  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val');
      hiddenInput.value = val;

      resetStars();
      fillUpTo(idx);
      // Mark only the chosen star with the .selected class for slight scale
      buttons[idx].classList.add('selected');
    });
  });
});

// ===============================================================
// NPS 1-10 Buttons Interactivity
// ===============================================================
document.querySelectorAll('.nps-box').forEach(box => {
  const hiddenInput = box.querySelector('input[type="hidden"]');
  const buttons = box.querySelectorAll('.nps-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      hiddenInput.value = btn.getAttribute('data-val');
    });
  });
});

// ===============================================================
// Form Submit Handler
// ===============================================================
const form = document.getElementById('feedbackForm');
if (form) {
  form.addEventListener('submit', () => {
    submitted = true;
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting...</span>';
    }
  });
}

function showSuccess() {
  const nameVal = document.getElementById('fullName').value.trim();
  const userNameSpan = document.getElementById('userNameSpan');
  if (nameVal && userNameSpan) {
    userNameSpan.textContent = nameVal.split(' ')[0];
  }

  document.getElementById('feedbackForm').style.display = 'none';
  document.querySelector('.wizard-header').style.display = 'none';
  document.getElementById('successScreen').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
