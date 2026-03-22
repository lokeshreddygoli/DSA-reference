// Tab switching
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tab-group');
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      group.querySelector('#' + btn.dataset.tab).classList.add('active');
    });
  });
}

// Quiz logic
function initQuiz() {
  document.querySelectorAll('.quiz-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const box = opt.closest('.quiz-box');
      if (box.querySelector('.quiz-opt.correct') || box.querySelector('.quiz-opt.wrong')) return;
      const feedback = box.querySelector('.quiz-feedback');
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
        feedback.className = 'quiz-feedback show correct';
        feedback.innerHTML = '✅ Correct! ' + feedback.dataset.correct;
      } else {
        opt.classList.add('wrong');
        feedback.className = 'quiz-feedback show wrong';
        feedback.innerHTML = '❌ Not quite. ' + feedback.dataset.wrong;
        box.querySelector('[data-correct="true"]').classList.add('correct');
      }
    });
  });
}

// Active sidebar link
function initSidebar() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-section a').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
}

// Smooth scroll for anchor links
function initAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initQuiz();
  initSidebar();
  initAnchors();
});
