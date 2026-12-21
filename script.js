const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

navLinks.forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
}));

const accordionItems = document.querySelectorAll('.accordion details');
accordionItems.forEach(item => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    accordionItems.forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});

const practiceLevel = document.querySelector('#practice-level');
const practiceTheme = document.querySelector('#practice-theme');
const practiceSearch = document.querySelector('#practice-search');
const practiceCards = [...document.querySelectorAll('.practice-card')];
const practiceCount = document.querySelector('#practice-count');
const practiceEmpty = document.querySelector('#practice-empty');

function filterPracticeCards() {
  const level = practiceLevel.value;
  const theme = practiceTheme.value;
  const search = practiceSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  practiceCards.forEach(card => {
    const matches = (level === 'all' || card.dataset.level === level)
      && (theme === 'all' || card.dataset.theme === theme)
      && (!search || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(search));

    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  practiceCount.textContent = `Showing ${visibleCount} of ${practiceCards.length} exercises`;
  practiceEmpty.hidden = visibleCount > 0;
}

if (practiceLevel && practiceTheme && practiceSearch && practiceCount && practiceEmpty) {
  [practiceLevel, practiceTheme].forEach(filter => filter.addEventListener('change', filterPracticeCards));
  practiceSearch.addEventListener('input', filterPracticeCards);
  document.querySelector('#practice-reset').addEventListener('click', () => {
    practiceLevel.value = 'all';
    practiceTheme.value = 'all';
    practiceSearch.value = '';
    filterPracticeCards();
  });
  filterPracticeCards();
}

const exerciseDialog = document.querySelector('#exercise-dialog');
if (exerciseDialog) {
  const dialogTitle = document.querySelector('#exercise-dialog-title');
  const dialogQuestion = document.querySelector('#dialog-question');
  const dialogAnswers = document.querySelector('#dialog-answers');
  const dialogFeedback = document.querySelector('#dialog-feedback');

  document.querySelectorAll('.practice-start').forEach(button => {
    button.addEventListener('click', () => {
      dialogTitle.textContent = button.dataset.title;
      dialogQuestion.textContent = button.dataset.question;
      dialogFeedback.textContent = '';
      dialogFeedback.className = 'dialog-feedback';
      dialogAnswers.replaceChildren();

      button.dataset.options.split('|').forEach(option => {
        const answer = document.createElement('button');
        answer.type = 'button';
        answer.textContent = option;
        answer.addEventListener('click', () => {
          const correct = option === button.dataset.answer;
          dialogAnswers.querySelectorAll('button').forEach(choice => {
            choice.disabled = true;
            if (choice.textContent === button.dataset.answer) choice.classList.add('is-correct');
          });
          if (!correct) answer.classList.add('is-wrong');
          dialogFeedback.textContent = correct
            ? 'Correct — très bien !'
            : `Not quite. The correct answer is “${button.dataset.answer}”.`;
          dialogFeedback.classList.add(correct ? 'is-correct' : 'is-wrong');
        });
        dialogAnswers.append(answer);
      });

      exerciseDialog.showModal();
    });
  });

  document.querySelector('.dialog-close').addEventListener('click', () => exerciseDialog.close());
  exerciseDialog.addEventListener('click', event => {
    if (event.target === exerciseDialog) exerciseDialog.close();
  });
}

const revealTargets = document.querySelectorAll('.course-card, .level-row, .about-art, .about-copy, .steps-grid article, .practice-card');
if ('IntersectionObserver' in window) {
  revealTargets.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(18px)';
    element.style.transition = `opacity .55s ease ${Math.min(index % 4, 3) * 70}ms, transform .55s ease ${Math.min(index % 4, 3) * 70}ms`;
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(element => observer.observe(element));
}
