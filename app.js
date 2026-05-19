// ─── Quiz Data ─────────────────────────────────────────────────
const flashcards = [
  {
    category: "Science & Nature",
    question: "What is the powerhouse of the cell?",
    answer: "The Mitochondria — it produces ATP energy through cellular respiration."
  },
  {
    category: "Science & Nature",
    question: "What planet is known as the Red Planet?",
    answer: "Mars — its reddish color comes from iron oxide (rust) on its surface."
  },
  {
    category: "World History",
    question: "In what year did World War II officially end?",
    answer: "1945 — Germany surrendered in May and Japan in September of 1945."
  },
  {
    category: "Mathematics",
    question: "What is the value of π (Pi) to five decimal places?",
    answer: "3.14159 — Pi is the ratio of a circle's circumference to its diameter."
  },
  {
    category: "Technology",
    question: "What does 'HTTP' stand for?",
    answer: "HyperText Transfer Protocol — the foundation of data on the World Wide Web."
  },
  {
    category: "Geography",
    question: "What is the longest river in the world?",
    answer: "The Nile River — stretching approximately 6,650 km through northeastern Africa."
  },
  {
    category: "Literature",
    question: "Who wrote the novel '1984'?",
    answer: "George Orwell — published in 1949, it depicts a dystopian totalitarian society."
  },
  {
    category: "Science & Nature",
    question: "What is the chemical symbol for Gold?",
    answer: "Au — from the Latin word 'Aurum', meaning shining dawn."
  }
];

// ─── State ─────────────────────────────────────────────────────
let currentIndex = 0;
let isFlipped     = false;
let correctCount  = 0;
let wrongCount    = 0;
let answered      = false;

// ─── Elements ──────────────────────────────────────────────────
const card           = document.getElementById('card');
const scene          = document.getElementById('scene');
const questionText   = document.getElementById('questionText');
const answerText     = document.getElementById('answerText');
const categoryBadge  = document.getElementById('categoryBadge');
const progressBar    = document.getElementById('progressBar');
const progressText   = document.getElementById('progressText');
const scoreDisplay   = document.getElementById('scoreDisplay');
const verdictButtons = document.getElementById('verdictButtons');
const btnCorrect     = document.getElementById('btnCorrect');
const btnWrong       = document.getElementById('btnWrong');
const resultScreen   = document.getElementById('resultScreen');
const restartBtn     = document.getElementById('restartBtn');
const playAgainBtn   = document.getElementById('playAgainBtn');

const statCorrect = document.getElementById('statCorrect');
const statWrong   = document.getElementById('statWrong');
const statPercent = document.getElementById('statPercent');
const resultTitle = document.getElementById('resultTitle');
const resultSubtitle = document.getElementById('resultSubtitle');
const resultTrophy   = document.getElementById('resultTrophy');

// ─── Load Card ─────────────────────────────────────────────────
function loadCard(index) {
  const fc = flashcards[index];

  // Reset flip state
  isFlipped = false;
  answered  = false;
  card.classList.remove('is-flipped');
  verdictButtons.classList.remove('visible');
  scene.classList.remove('flash-correct', 'flash-wrong');

  // Re-trigger entrance animation
  card.style.animation = 'none';
  card.offsetHeight; // reflow
  card.style.animation = 'cardEntrance 0.6s cubic-bezier(0.4,0,0.2,1) both';

  // Set content
  questionText.textContent  = fc.question;
  answerText.textContent    = fc.answer;
  categoryBadge.textContent = fc.category;

  // Progress
  const progress = ((index) / flashcards.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `Card ${index + 1} of ${flashcards.length}`;

  // Score
  const total = correctCount + wrongCount;
  scoreDisplay.textContent = `${correctCount} / ${total}`;
}

// ─── Flip Card ─────────────────────────────────────────────────
function flipCard() {
  if (answered) return;
  isFlipped = !isFlipped;
  card.classList.toggle('is-flipped', isFlipped);

  if (isFlipped) {
    // Show verdict buttons
    setTimeout(() => {
      verdictButtons.classList.add('visible');
    }, 400);
  } else {
    verdictButtons.classList.remove('visible');
  }
}

// ─── Record Answer ─────────────────────────────────────────────
function recordAnswer(isCorrect) {
  if (answered || !isFlipped) return;
  answered = true;

  if (isCorrect) {
    correctCount++;
    scene.classList.add('flash-correct');
  } else {
    wrongCount++;
    scene.classList.add('flash-wrong');
  }

  // Update score immediately
  const total = correctCount + wrongCount;
  scoreDisplay.textContent = `${correctCount} / ${total}`;

  // Advance after short delay
  setTimeout(() => {
    if (currentIndex + 1 < flashcards.length) {
      currentIndex++;
      loadCard(currentIndex);
    } else {
      showResults();
    }
  }, 600);
}

// ─── Show Results ───────────────────────────────────────────────
function showResults() {
  const total   = flashcards.length;
  const pct     = Math.round((correctCount / total) * 100);

  statCorrect.textContent = correctCount;
  statWrong.textContent   = wrongCount;
  statPercent.textContent = `${pct}%`;

  progressBar.style.width = '100%';
  progressText.textContent = 'Complete!';

  if (pct === 100) {
    resultTrophy.textContent   = '🏆';
    resultTitle.textContent    = 'Perfect Score!';
    resultSubtitle.textContent = 'Absolutely flawless. You crushed it!';
  } else if (pct >= 75) {
    resultTrophy.textContent   = '🌟';
    resultTitle.textContent    = 'Great Job!';
    resultSubtitle.textContent = 'You really know your stuff.';
  } else if (pct >= 50) {
    resultTrophy.textContent   = '👍';
    resultTitle.textContent    = 'Not Bad!';
    resultSubtitle.textContent = 'Keep studying and you\'ll ace it next time.';
  } else {
    resultTrophy.textContent   = '📚';
    resultTitle.textContent    = 'Keep Practicing!';
    resultSubtitle.textContent = 'Learning takes time. You\'ve got this!';
  }

  resultScreen.classList.add('show');
}

// ─── Restart ────────────────────────────────────────────────────
function restart() {
  currentIndex  = 0;
  correctCount  = 0;
  wrongCount    = 0;
  resultScreen.classList.remove('show');
  loadCard(0);
}

// ─── Event Listeners ────────────────────────────────────────────
scene.addEventListener('click', flipCard);
btnCorrect.addEventListener('click', (e) => { e.stopPropagation(); recordAnswer(true);  });
btnWrong.addEventListener  ('click', (e) => { e.stopPropagation(); recordAnswer(false); });
restartBtn.addEventListener('click', restart);
playAgainBtn.addEventListener('click', restart);

// Keyboard controls
document.addEventListener('keydown', (e) => {
  if (resultScreen.classList.contains('show')) return;
  if (e.code === 'Space') {
    e.preventDefault();
    flipCard();
  }
  if (e.code === 'ArrowRight') recordAnswer(true);
  if (e.code === 'ArrowLeft')  recordAnswer(false);
});

// ─── Init ────────────────────────────────────────────────────────
loadCard(0);
