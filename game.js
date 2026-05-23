// ─── AI PERSONALITIES ────────────────────────────────────────────────────────
const AI_PERSONALITIES = [
  { name: "SpeedDemon",    emoji: "⚡", minT: 0.8,  maxT: 2.2,  acc: 0.58, tag: "Lightning-fast, often reckless" },
  { name: "TheScholar",    emoji: "📚", minT: 7.5,  maxT: 9.7,  acc: 0.93, tag: "Agonisingly slow, almost always right" },
  { name: "BalancedBob",   emoji: "⚖️", minT: 4.0,  maxT: 6.0,  acc: 0.76, tag: "Perfectly average in every way" },
  { name: "RecklessRex",   emoji: "💥", minT: 0.5,  maxT: 1.5,  acc: 0.44, tag: "Answers before reading the question" },
  { name: "PonderingPete", emoji: "🤔", minT: 7.0,  maxT: 9.5,  acc: 0.84, tag: "Overthinks but usually nails it" },
  { name: "LuckyLucy",     emoji: "🍀", minT: 3.0,  maxT: 5.5,  acc: 0.60, tag: "Suspiciously lucky on hard questions" },
  { name: "AnimeFanatic",  emoji: "🎌", minT: 1.5,  maxT: 3.5,  acc: 0.65, catBonus: { anime: 0.30 }, tag: "Anime god, clueless elsewhere" },
  { name: "CricketGuru",   emoji: "🏏", minT: 1.5,  maxT: 3.5,  acc: 0.65, catBonus: { cricket: 0.30 }, tag: "Cricket encyclopedia, rest is fog" },
  { name: "ScienceNerd",   emoji: "🔬", minT: 2.0,  maxT: 4.0,  acc: 0.65, catBonus: { science: 0.30 }, tag: "Science fanatic, fails pop culture" },
  { name: "HistoryBuff",   emoji: "🏛️", minT: 2.0,  maxT: 4.0,  acc: 0.65, catBonus: { indian_history: 0.30 }, tag: "Historian, struggles with modern topics" },
  { name: "GeoGuru",       emoji: "🌍", minT: 2.0,  maxT: 4.0,  acc: 0.65, catBonus: { geography: 0.30 }, tag: "Maps tattooed on their brain" },
  { name: "ConfidentCarla",emoji: "😎", minT: 1.8,  maxT: 3.2,  acc: 0.70, tag: "Always confident, mostly right" },
  { name: "AnxiousAndy",   emoji: "😰", minT: 8.0,  maxT: 9.9,  acc: 0.73, tag: "Panics every round but survives" },
  { name: "WildcardWendy", emoji: "🎲", minT: 0.5,  maxT: 9.5,  acc: 0.50, wildcard: true, tag: "Completely unpredictable" },
  { name: "EarlyBird",     emoji: "🐦", minT: 0.6,  maxT: 1.8,  acc: 0.57, tag: "Always first, accuracy is questionable" },
  { name: "ClutchPlayer",  emoji: "🎯", minT: 5.0,  maxT: 8.0,  acc: 0.65, clutch: true, tag: "Gets better as others fall" },
  { name: "ConsistentColin",emoji:"🔒", minT: 4.0,  maxT: 5.0,  acc: 0.79, tag: "Boring but reliable 79% accuracy" },
  { name: "LastMinuteLou", emoji: "⏰", minT: 8.5,  maxT: 9.9,  acc: 0.80, tag: "Answers in the final milliseconds" },
  { name: "RandomRobin",   emoji: "🎠", minT: 1.0,  maxT: 9.0,  acc: 0.52, tag: "Nobody knows what Robin will do" },
];

// ─── GAME STATE ───────────────────────────────────────────────────────────────
let S = {
  players: [],
  active: [],
  eliminated: [],
  round: 0,
  question: null,
  pool: null,
  difficulty: 'easy',
  phase: 'welcome',
  humanAnswered: false,
  humanAnswerIdx: null,
  humanAnswerTime: null,
  humanEliminated: false,
  timerInterval: null,
  timeLeft: 10,
  questionStart: 0,
  score: 0,
  correct: 0,
  streak: 0,
  aiAnswers: {},
  aiTimeouts: [],
  usedEasy: 0, usedMedium: 0, usedHard: 0,
  consecutiveNoElim: 0,
  isTie: false,
  tieWinners: [],
};

// ─── INIT ─────────────────────────────────────────────────────────────────────
function init() {
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-play-again').addEventListener('click', () => location.reload());

  // create floating particles on welcome screen
  const pb = document.getElementById('particles-bg');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${3+Math.random()*4}s;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px;opacity:${0.2+Math.random()*0.5}`;
    pb.appendChild(p);
  }
}

function startGame() {
  const nameInput = document.getElementById('player-name-input');
  const name = nameInput.value.trim() || 'You';

  S.players = [];
  S.active = [];
  S.eliminated = [];
  S.round = 0;
  S.score = 0;
  S.correct = 0;
  S.streak = 0;
  S.humanEliminated = false;
  S.consecutiveNoElim = 0;
  S.isTie = false;
  S.tieWinners = [];
  S.pool = buildQuestionPool();

  // Create human player
  const human = { id: 'human', name, emoji: '🧠', isHuman: true, correct: 0, totalAnswered: 0, eliminatedAt: null, personality: null };
  S.players.push(human);
  S.active.push(human);

  // Create AI players
  AI_PERSONALITIES.forEach((p, i) => {
    const ai = {
      id: `ai_${i}`, name: p.name, emoji: p.emoji, isHuman: false,
      correct: 0, totalAnswered: 0, eliminatedAt: null, personality: p,
    };
    S.players.push(ai);
    S.active.push(ai);
  });

  showScreen('screen-game');
  renderPlayersGrid();
  updateLeaderboard();
  updateHUD();

  setTimeout(nextQuestion, 800);
}

// ─── QUESTION FLOW ────────────────────────────────────────────────────────────
function nextQuestion() {
  if (checkGameEnd()) return;

  S.round++;
  // Determine difficulty from player count
  const alive = S.active.length;
  if (alive <= 6) S.difficulty = 'hard';
  else if (alive <= 13) S.difficulty = 'medium';
  else S.difficulty = 'easy';

  const question = pickQuestion(S.difficulty);
  if (!question) {
    // Ran out — try next difficulty
    if (S.difficulty === 'easy') { S.difficulty = 'medium'; }
    else if (S.difficulty === 'medium') { S.difficulty = 'hard'; }
    const q2 = pickQuestion(S.difficulty);
    if (!q2) { endGame(); return; }
    showQuestion(q2);
  } else {
    showQuestion(question);
  }
}

function pickQuestion(diff) {
  const pool = S.pool[diff];
  const key = `used${diff.charAt(0).toUpperCase()+diff.slice(1)}`;
  if (S[key] >= pool.length) return null;
  return pool[S[key]++];
}

function showQuestion(q) {
  S.question = q;
  S.humanAnswered = false;
  S.humanAnswerIdx = null;
  S.humanAnswerTime = null;
  S.aiAnswers = {};
  S.timeLeft = 10;
  S.questionStart = Date.now();
  S.phase = 'question';

  // Reset player answer states
  S.active.forEach(p => { p._answered = false; p._answerIdx = null; p._isCorrect = null; });

  // Update HUD
  document.getElementById('hud-round').textContent = S.round;
  document.getElementById('hud-alive').textContent = S.active.length;
  document.getElementById('hud-category').textContent = q.categoryLabel;
  document.getElementById('hud-difficulty').className = `difficulty-tag diff-${q.difficulty}`;
  document.getElementById('hud-difficulty').textContent = q.difficulty.toUpperCase();

  // Hide results phase, reset locked indicator
  document.getElementById('results-phase').style.display = 'none';
  document.getElementById('locked-indicator').style.display = 'none';

  // Render question
  document.getElementById('q-number').textContent = `Q${S.round}`;
  document.getElementById('q-text').textContent = q.q;

  // Render shuffled options
  const optionsGrid = document.getElementById('options-grid');
  optionsGrid.innerHTML = '';

  // Build a shuffled display order but keep track of real correct index
  const indices = [0, 1, 2, 3];
  // Don't shuffle — we always put correct answer at index q.a which is always 3
  // But let's shuffle display order to prevent patterns
  const displayOrder = shuffle([0, 1, 2, 3]);
  q._displayOrder = displayOrder; // for reference later

  displayOrder.forEach((realIdx, displayPos) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.realIdx = realIdx;
    btn.dataset.displayPos = displayPos;
    // Label A/B/C/D
    const label = String.fromCharCode(65 + displayPos);
    btn.innerHTML = `<span class="opt-label">${label}</span><span class="opt-text">${q.o[realIdx]}</span>`;
    if (!S.humanEliminated) {
      btn.addEventListener('click', () => handleHumanAnswer(realIdx, btn));
    }
    optionsGrid.appendChild(btn);
  });

  // Reset player cards for this question
  S.active.forEach(p => {
    const card = document.getElementById(`pcard-${p.id}`);
    if (card) {
      card.classList.remove('thinking', 'answered', 'correct-q', 'wrong-q');
      card.classList.add('thinking');
    }
  });

  // Pre-compute and schedule AI answers
  S.aiTimeouts.forEach(t => clearTimeout(t));
  S.aiTimeouts = [];

  S.active.filter(p => !p.isHuman).forEach(ai => {
    const p = ai.personality;
    const acc = getAIAccuracy(ai, q);
    const isCorrect = p.wildcard ? (Math.random() < (0.3 + Math.random() * 0.6)) : (Math.random() < acc);
    const answerIdx = isCorrect ? q.a : getWrongIdx(q.a);
    const t = p.minT + Math.random() * (p.maxT - p.minT);

    ai._isCorrect = isCorrect;
    ai._answerIdx = answerIdx;
    ai._answerTime = t;
    ai._answered = false;

    const tid = setTimeout(() => {
      if (S.phase !== 'question') return;
      ai._answered = true;
      const card = document.getElementById(`pcard-${ai.id}`);
      if (card) {
        card.classList.remove('thinking');
        card.classList.add('answered');
      }
    }, t * 1000);
    S.aiTimeouts.push(tid);
  });

  // Start countdown
  updateTimerDisplay(10);
  S.timerInterval = setInterval(tickTimer, 100);
}

function tickTimer() {
  const elapsed = (Date.now() - S.questionStart) / 1000;
  S.timeLeft = Math.max(0, 10 - elapsed);
  updateTimerDisplay(S.timeLeft);

  if (S.timeLeft <= 0) {
    clearInterval(S.timerInterval);
    endQuestion();
  }
}

function handleHumanAnswer(realIdx, btn) {
  if (S.humanAnswered || S.phase !== 'question') return;
  S.humanAnswered = true;
  S.humanAnswerIdx = realIdx;
  S.humanAnswerTime = (Date.now() - S.questionStart) / 1000;

  // Lock the button visually
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
  btn.classList.add('selected');
  document.getElementById('locked-indicator').style.display = '';

  const humanCard = document.getElementById('pcard-human');
  if (humanCard) { humanCard.classList.remove('thinking'); humanCard.classList.add('answered'); }
}

function endQuestion() {
  S.phase = 'results';
  S.aiTimeouts.forEach(t => clearTimeout(t));

  const q = S.question;
  const toEliminate = [];

  // Process human
  const human = S.players.find(p => p.isHuman);
  if (S.active.includes(human)) {
    human.totalAnswered++;
    if (S.humanAnswered && S.humanAnswerIdx === q.a) {
      human.correct++;
      human._isCorrect = true;
      human._answered = true;
      const speed = S.humanAnswerTime || 10;
      const speedBonus = Math.round((10 - speed) * 5);
      const mult = S.streak >= 5 ? 2.0 : S.streak >= 3 ? 1.5 : 1.0;
      S.score += Math.round((100 + speedBonus) * mult);
      S.correct++;
      S.streak++;
    } else {
      human._isCorrect = false;
      human._answered = S.humanAnswered;
      S.streak = 0;
      toEliminate.push(human);
    }
  }

  // Process AIs
  S.active.filter(p => !p.isHuman).forEach(ai => {
    ai.totalAnswered++;
    if (ai._isCorrect) {
      ai.correct++;
    } else {
      toEliminate.push(ai);
    }
  });

  // ── FINALE RULES: exactly 2 players remain ──
  if (S.active.length === 2) {
    const [p1, p2] = S.active;
    const p1Wrong = toEliminate.includes(p1);
    const p2Wrong = toEliminate.includes(p2);

    if (p1Wrong && p2Wrong) {
      // Both wrong → tie, both win
      S.isTie = true;
      S.tieWinners = [p1, p2];
      showResults(q, [p1, p2]);
      return;
    }

    if (!p1Wrong && !p2Wrong) {
      // Both right → faster one wins; simultaneous = tie
      const p1Time = p1.isHuman ? (S.humanAnswerTime ?? 10) : (p1._answerTime ?? 10);
      const p2Time = p2.isHuman ? (S.humanAnswerTime ?? 10) : (p2._answerTime ?? 10);
      if (Math.abs(p1Time - p2Time) < 0.05) {
        S.isTie = true;
        S.tieWinners = [p1, p2];
        showResults(q, []);
      } else {
        const loser = p1Time > p2Time ? p1 : p2;
        showResults(q, [loser]);
      }
      return;
    }

    // One right, one wrong → normal fall-through (wrong one already in toEliminate)
    showResults(q, toEliminate);
    return;
  }

  // Prevent all-survive forever: if 5 rounds with 0 eliminations, eliminate slowest
  if (toEliminate.length === 0) {
    S.consecutiveNoElim++;
    if (S.consecutiveNoElim >= 5 && S.active.length > 1) {
      // Eliminate the AI with lowest time (was fastest but we fake a "pressure" rule)
      const aiActive = S.active.filter(p => !p.isHuman);
      if (aiActive.length > 0) {
        // Eliminate randomly one of the lower-accuracy AIs still active
        const target = aiActive.reduce((worst, ai) =>
          ai.personality.acc < worst.personality.acc ? ai : worst, aiActive[0]);
        toEliminate.push(target);
        target._pressureElim = true;
      }
      S.consecutiveNoElim = 0;
    }
  } else {
    S.consecutiveNoElim = 0;
  }

  showResults(q, toEliminate);
}

function showResults(q, toEliminate) {
  document.getElementById('results-phase').style.display = '';
  document.getElementById('locked-indicator').style.display = 'none';

  // Update existing option buttons in-place with correct/wrong highlights
  document.querySelectorAll('#options-grid .option-btn').forEach(btn => {
    btn.disabled = true;
    const realIdx = parseInt(btn.dataset.realIdx);
    const isCorrect = realIdx === q.a;
    const isHumanPick = realIdx === S.humanAnswerIdx;
    if (isCorrect) {
      btn.classList.add('correct-reveal');
      const tick = document.createElement('span');
      tick.className = 'opt-tick';
      tick.textContent = '✓';
      btn.appendChild(tick);
    } else if (isHumanPick) {
      btn.classList.add('wrong-reveal');
    }
    btn.classList.remove('selected');
    if (isHumanPick && isCorrect) btn.classList.add('human-correct-reveal');
  });

  document.getElementById('correct-answer-reveal').innerHTML =
    `<div class="correct-banner">✅ Correct: <strong>${q.o[q.a]}</strong></div>`;

  // Update player cards to show correct/wrong
  S.active.forEach(p => {
    const card = document.getElementById(`pcard-${p.id}`);
    if (!card) return;
    card.classList.remove('thinking', 'answered');
    if (p._isCorrect) card.classList.add('correct-q');
    else card.classList.add('wrong-q');
  });

  // Show results summary
  const survived = S.active.filter(p => !toEliminate.includes(p));
  const elimCount = toEliminate.length;
  document.getElementById('results-summary').innerHTML =
    `<div class="res-row">✅ <strong>${survived.length}</strong> survived &nbsp;|&nbsp; ❌ <strong>${elimCount}</strong> eliminated</div>` +
    (S.humanEliminated ? '' :
      S.active.includes(S.players.find(p => p.isHuman)) && !toEliminate.includes(S.players.find(p => p.isHuman)) ?
        `<div class="res-human-ok">💪 You survived!</div>` :
        toEliminate.includes(S.players.find(p => p.isHuman)) ?
          `<div class="res-human-out">💀 You were eliminated!</div>` : ''
    );

  // Update HUD score
  document.getElementById('hud-score').textContent = S.score;
  document.getElementById('hud-streak').textContent = S.streak;

  // After 1.5s, animate eliminations
  setTimeout(() => {
    toEliminate.forEach(p => eliminatePlayer(p));
    setTimeout(() => {
      updateLeaderboard();
      updateHUD();
      if (checkGameEnd()) return;

      // Show next button or auto-advance in spectator
      const nextBtn = document.getElementById('btn-next');
      nextBtn.style.display = '';
      nextBtn.onclick = () => { nextBtn.style.display = 'none'; nextQuestion(); };

      // Auto-advance after 5 seconds
      setTimeout(() => {
        if (S.phase === 'results') {
          nextBtn.style.display = 'none';
          nextQuestion();
        }
      }, 5000);
    }, 1200);
  }, 1200);
}

function eliminatePlayer(player) {
  S.active = S.active.filter(p => p.id !== player.id);
  player.eliminatedAt = S.round;
  S.eliminated.unshift(player);
  if (player.isHuman) S.humanEliminated = true;

  const card = document.getElementById(`pcard-${player.id}`);
  if (card) {
    card.classList.add('eliminating');
    setTimeout(() => card.classList.add('eliminated'), 600);
  }

  // Add to recent eliminations feed
  const feed = document.getElementById('elim-list');
  const item = document.createElement('div');
  item.className = 'elim-item';
  item.innerHTML = `${player.emoji} <strong>${player.name}</strong> <span class="elim-round">R${S.round}</span>`;
  feed.insertBefore(item, feed.firstChild);
  if (feed.children.length > 5) feed.removeChild(feed.lastChild);
}

function checkGameEnd() {
  if (S.isTie || S.active.length <= 1) {
    setTimeout(() => endGame(), 1500);
    return true;
  }
  return false;
}

function endGame() {
  S.phase = 'ended';
  if (S.isTie && S.tieWinners.length >= 2) {
    showWinner(S.tieWinners[0], S.tieWinners[1]);
    return;
  }
  const winner = S.active[0] || S.eliminated[0];
  if (!winner) return;
  showWinner(winner, null);
}

function showWinner(winner, winner2 = null) {
  showScreen('screen-winner');
  const isTie = winner2 !== null;

  document.getElementById('winner-crown').textContent = isTie ? '🤝' : '👑';
  document.getElementById('winner-heading').textContent = isTie ? "IT'S A TIE!" : 'WINNER!';
  document.getElementById('winner-name').textContent = isTie
    ? `${winner.name} & ${winner2.name}` : winner.name;
  document.getElementById('winner-type').textContent = isTie
    ? '🤝 Both players tied!'
    : (winner.isHuman ? '🧠 Human Champion' : `${winner.emoji} AI Player`);
  document.getElementById('wstat-correct').textContent = winner.correct;
  document.getElementById('wstat-accuracy').textContent = winner.totalAnswered > 0
    ? Math.round((winner.correct / winner.totalAnswered) * 100) + '%' : '0%';
  document.getElementById('wstat-rounds').textContent = S.round;

  // Final standings — tie winners go first even if both were eliminated
  const tieSet = new Set(S.tieWinners.map(p => p.id));
  const all = isTie
    ? [...S.tieWinners, ...S.eliminated.filter(p => !tieSet.has(p.id))]
    : [...S.active, ...S.eliminated];
  const standingsEl = document.getElementById('final-standings');
  standingsEl.innerHTML = '';
  all.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = `standing-row ${p.isHuman ? 'standing-human' : ''}`;
    const isTieWinner = tieSet.has(p.id);
    const pos = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
    const acc = p.totalAnswered > 0 ? Math.round((p.correct / p.totalAnswered) * 100) + '%' : 'N/A';
    const elim = isTieWinner ? '🤝 Tied!' : (p.eliminatedAt ? `Elim R${p.eliminatedAt}` : '🏆 Winner');
    row.innerHTML = `<span class="sp-pos">${pos}</span><span class="sp-emoji">${p.emoji}</span><span class="sp-name">${p.name}</span><span class="sp-acc">${acc}</span><span class="sp-elim">${elim}</span>`;
    standingsEl.appendChild(row);
  });

  launchConfetti();
}

// ─── UI HELPERS ───────────────────────────────────────────────────────────────
function renderPlayersGrid() {
  const grid = document.getElementById('players-grid');
  grid.innerHTML = '';
  S.players.forEach(p => {
    const card = document.createElement('div');
    card.className = `player-card ${p.isHuman ? 'human-card' : ''}`;
    card.id = `pcard-${p.id}`;
    const tag = p.isHuman ? 'YOU' : (p.personality.tag.split(',')[0].split(' ').slice(0, 2).join(' '));
    card.innerHTML = `
      <div class="pcard-emoji">${p.emoji}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-tag">${tag}</div>
      <div class="pcard-status"></div>
    `;
    grid.appendChild(card);
  });
}

function updateLeaderboard() {
  const list = document.getElementById('leaderboard-list');
  list.innerHTML = '';
  const sorted = [...S.active].sort((a, b) => {
    const accA = a.totalAnswered > 0 ? a.correct / a.totalAnswered : 0;
    const accB = b.totalAnswered > 0 ? b.correct / b.totalAnswered : 0;
    return accB - accA;
  });
  sorted.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = `lb-row ${p.isHuman ? 'lb-human' : ''}`;
    const acc = p.totalAnswered > 0 ? Math.round((p.correct / p.totalAnswered) * 100) + '%' : '-';
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`;
    row.innerHTML = `<span class="lb-pos">${medal}</span><span class="lb-emoji">${p.emoji}</span><span class="lb-name">${p.name}</span><span class="lb-acc">${acc}</span>`;
    list.appendChild(row);
  });
}

function updateHUD() {
  document.getElementById('hud-alive').textContent = S.active.length;
  document.getElementById('hud-score').textContent = S.score;
  document.getElementById('hud-streak').textContent = S.streak;
}

function updateTimerDisplay(t) {
  const n = Math.ceil(t);
  document.getElementById('timer-text').textContent = n;

  const r = 44;
  const circ = 2 * Math.PI * r;
  const frac = t / 10;
  const offset = circ * (1 - frac);

  const ring = document.getElementById('timer-progress');
  ring.style.strokeDasharray = `${circ}`;
  ring.style.strokeDashoffset = `${offset}`;

  // Color transition: green → yellow → red
  const hue = Math.round(frac * 120); // 120=green, 0=red
  ring.style.stroke = `hsl(${hue}, 100%, 50%)`;

  // Pulse when < 3 seconds
  const wrap = document.querySelector('.timer-wrap');
  if (t <= 3) wrap.classList.add('timer-urgent');
  else wrap.classList.remove('timer-urgent');
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ─── AI ACCURACY CALC ────────────────────────────────────────────────────────
function getAIAccuracy(ai, q) {
  const p = ai.personality;
  let acc = p.acc;

  // Category bonus
  if (p.catBonus && p.catBonus[q.category]) acc += p.catBonus[q.category];

  // Difficulty modifier
  if (q.difficulty === 'easy') acc += 0.04;
  else if (q.difficulty === 'hard') acc -= 0.14;

  // Clutch bonus — gets better as fewer players remain
  if (p.clutch) {
    const aliveRatio = S.active.length / 20;
    acc += (1 - aliveRatio) * 0.25;
  }

  // Lucky Lucy gets bonus on hard
  if (p.name === 'LuckyLucy' && q.difficulty === 'hard') acc += 0.18;

  return Math.min(0.97, Math.max(0.10, acc));
}

function getWrongIdx(correctIdx) {
  const opts = [0, 1, 2, 3].filter(i => i !== correctIdx);
  return opts[Math.floor(Math.random() * opts.length)];
}

// ─── CONFETTI ────────────────────────────────────────────────────────────────
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff9ff3','#f8f9fa'];

  for (let i = 0; i < 180; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 6 + Math.random() * 10,
      h: 4 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 3,
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.2,
    });
  }

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotV;
      if (p.y > canvas.height) {
        p.y = -p.h;
        p.x = Math.random() * canvas.width;
      }
    });
    frame = requestAnimationFrame(draw);
  }
  draw();
  setTimeout(() => cancelAnimationFrame(frame), 8000);
}

window.addEventListener('DOMContentLoaded', init);
