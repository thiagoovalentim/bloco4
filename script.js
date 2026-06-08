const list = document.getElementById('questionsList');
const filters = document.querySelectorAll('.filter');
const searchInput = document.getElementById('searchInput');
const backToTop = document.getElementById('backToTop');
let currentFilter = 'all';

function normalize(text) {
  return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function renderQuestions() {
  const term = normalize(searchInput.value.trim());
  const filtered = window.QUESTIONS.filter(q => {
    const byFilter = currentFilter === 'all' || q.tag === currentFilter;
    const haystack = normalize(`${q.n} ${q.topic} ${q.q} ${q.answer} ${q.comment} ${q.tip}`);
    const bySearch = !term || haystack.includes(term);
    return byFilter && bySearch;
  });

  if (!filtered.length) {
    list.innerHTML = '<div class="empty-state">Nenhuma questão encontrada com esse filtro.</div>';
    return;
  }

  list.innerHTML = filtered.map(q => `
    <article class="question-card" data-tag="${q.tag}">
      <button class="question-head" type="button">
        <div class="question-main">
          <span class="q-number">${q.n}</span>
          <span class="q-title">
            <strong>${q.topic}</strong>
            <span>${q.q}</span>
          </span>
        </div>
        <span class="q-answer"><span>Resposta</span><strong>${q.answer}</strong><i class="plus">+</i></span>
      </button>
      <div class="question-body">
        <p>${q.comment}</p>
        <div class="comment-box">
          <div><strong>Por que é essa?</strong><p>${q.comment}</p></div>
          <div><strong>Macete</strong><p>${q.tip}</p></div>
        </div>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.question-head').forEach(button => {
    button.addEventListener('click', () => {
      button.closest('.question-card').classList.toggle('open');
    });
  });
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderQuestions();
  });
});

searchInput.addEventListener('input', renderQuestions);

window.addEventListener('scroll', () => {
  if (window.scrollY > 420) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

renderQuestions();
