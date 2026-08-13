/* ============================================================
 * STM32 + FreeRTOS 刷题网站 - 核心逻辑
 * 功能：模式选择 / 答题判分 / 答错显示解析 / 30 分钟倒计时
 *       / 错题本（localStorage）/ 成绩统计 / 分类正确率
 * ============================================================ */
(function () {
'use strict';

const $ = (id) => document.getElementById(id);
const LS_KEY = 'qrs_wrong_ids';
const EXAM_MINUTES = 30;   // 一套练习限时 30 分钟
const PAPER_SIZE = 60;     // 随机组卷每套题数
const CATEGORY_MAX = 25;   // 分类刷题单类最多题数

const els = {
  startView: $('start-view'), quizView: $('quiz-view'), resultView: $('result-view'),
  timer: $('timer'),
  btnPause: $('btn-pause'), btnQuit: $('btn-quit'),
  totalCount: $('total-count'), wrongCount: $('wrong-count'),
  categoryPicker: $('category-picker'), categoryList: $('category-list'),
  btnCancelCategory: $('btn-cancel-category'),
  progressFill: $('progress-fill'), progressText: $('progress-text'),
  qIndex: $('q-index'), qCategory: $('q-category'), qType: $('q-type'),
  qCode: $('q-code'), qText: $('q-text'),
  qOptions: $('q-options'), qInput: $('q-input'), blankAnswer: $('blank-answer'),
  feedback: $('feedback'),
  btnPrev: $('btn-prev'), btnSubmit: $('btn-submit'), btnNext: $('btn-next'), btnFinish: $('btn-finish'),
  scoreRing: $('score-ring'), scoreNum: $('score-num'),
  statTotal: $('stat-total'), statCorrect: $('stat-correct'), statWrong: $('stat-wrong'), statTime: $('stat-time'),
  catStatList: $('cat-stat-list'), wrongList: $('wrong-list'), wrongEmpty: $('wrong-empty'),
  btnAgain: $('btn-again'), btnRetryWrong: $('btn-retry-wrong'), btnHome: $('btn-home')
};

const state = {
  mode: null,        // 'random' | 'category' | 'wrong'
  category: null,    // 分类刷题时选中的分类
  list: [],          // 本次做题顺序（题目对象数组）
  index: 0,
  records: {},       // index -> { answer, correct, submitted }
  drafts: {},        // index -> 未提交时的草稿答案
  remain: EXAM_MINUTES * 60,
  paused: false,
  timerId: null
};

const TYPE_NAMES = { single: '单选题', judge: '判断题', blank: '填空题', program: '程序找错题' };

/* ---------- 错题本（localStorage） ---------- */
function getWrongIds() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch (e) { return []; }
}
function saveWrongIds(ids) { localStorage.setItem(LS_KEY, JSON.stringify(ids)); }
function addWrong(id) {
  const s = new Set(getWrongIds());
  s.add(id);
  saveWrongIds([...s]);
  refreshWrongCount();
}
function removeWrong(id) {
  const s = new Set(getWrongIds());
  s.delete(id);
  saveWrongIds([...s]);
  refreshWrongCount();
}
function refreshWrongCount() { els.wrongCount.textContent = getWrongIds().length; }

/* ---------- 工具函数 ---------- */
function normalize(s) {
  return String(s).trim().toLowerCase()
    .replace(/[\s\u3000]+/g, '')
    .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
}
function isCorrect(q, userAnswer) {
  if (q.type === 'blank') return q.answer.some((a) => normalize(a) === normalize(userAnswer));
  return q.answer === userAnswer;
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}
function answerText(q, ans) {
  if (ans === null || ans === undefined || ans === '') return '（未作答）';
  if (q.type === 'single' || q.type === 'program') {
    const letter = String(ans);
    const opt = q.options[letter.charCodeAt(0) - 65];
    return opt !== undefined ? letter + '. ' + opt : letter;
  }
  return String(ans);
}

/* ---------- 抽题 ---------- */
// 随机组卷：从总题库按题型比例抽取一套（程序题每套最多 3 道）
function buildRandomPaper() {
  const byType = { single: [], judge: [], blank: [], program: [] };
  QUESTIONS.forEach((q) => { byType[q.type].push(q); });
  const pick = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

  const nProg = Math.min(3, byType.program.length);
  let rest = PAPER_SIZE - nProg;
  const avail = { single: byType.single.length, judge: byType.judge.length, blank: byType.blank.length };
  const totalA = avail.single + avail.judge + avail.blank;

  let nSingle = Math.round(rest * avail.single / totalA);
  let nJudge = Math.round(rest * avail.judge / totalA);
  let nBlank = rest - nSingle - nJudge;

  // 某题型数量不足时，把配额转给其他题型
  if (nSingle > avail.single) { nBlank += nSingle - avail.single; nSingle = avail.single; }
  if (nJudge > avail.judge) { nBlank += nJudge - avail.judge; nJudge = avail.judge; }
  if (nBlank > avail.blank) { nSingle += nBlank - avail.blank; nBlank = avail.blank; }
  nSingle = Math.min(nSingle, avail.single);
  nJudge = Math.min(nJudge, avail.judge);
  nBlank = Math.min(nBlank, avail.blank);

  const paper = [
    ...pick(byType.single, nSingle),
    ...pick(byType.judge, nJudge),
    ...pick(byType.blank, nBlank),
    ...pick(byType.program, nProg)
  ];
  return shuffle(paper);
}

// 分类刷题：单类题目太多时随机抽 CATEGORY_MAX 题
function startCategoryQuiz(cat) {
  const all = QUESTIONS.filter((q) => q.category === cat);
  state.category = cat;
  state.list = shuffle(all).slice(0, Math.min(all.length, CATEGORY_MAX));
  beginQuiz();
}

/* ---------- 模式选择 ---------- */
function show(view) {
  els.startView.classList.toggle('hidden', view !== 'start');
  els.quizView.classList.toggle('hidden', view !== 'quiz');
  els.resultView.classList.toggle('hidden', view !== 'result');
  // 暂停按钮只在答题界面显示
  const inQuiz = view === 'quiz';
  els.btnPause.classList.toggle('hidden', !inQuiz);
  if (!inQuiz && state.paused) {
    state.paused = false;
    updatePauseBtn();
  }
}

// 退出本次练习（不交卷，直接回首页；已提交题目的对错已实时记入错题本）
function quitQuiz() {
  if (!confirm('确定退出本次练习吗？\n已提交题目的对错会保留在错题本中，但本次答题进度将清空。')) return;
  stopTimer();
  state.paused = false;
  updatePauseBtn();
  show('start');
}

function startMode(mode) {
  state.mode = mode;
  state.category = null;
  els.categoryPicker.classList.add('hidden');

  if (mode === 'random') {
    state.list = buildRandomPaper();
  } else if (mode === 'category') {
    renderCategoryList();
    els.categoryPicker.classList.remove('hidden');
    return; // 等待用户选择分类
  } else if (mode === 'wrong') {
    const wrongIds = getWrongIds();
    if (wrongIds.length === 0) {
      alert('错题本目前是空的，先去刷一轮题吧！');
      return;
    }
    const byId = {};
    QUESTIONS.forEach((q) => { byId[q.id] = q; });
    state.list = wrongIds.map((id) => byId[id]).filter(Boolean);
  }

  beginQuiz();
}

function renderCategoryList() {
  els.categoryList.innerHTML = '';
  QUESTION_CATEGORIES.forEach((cat) => {
    const all = QUESTIONS.filter((q) => q.category === cat);
    const count = all.length;
    const chip = document.createElement('button');
    chip.className = 'cat-chip';
    chip.textContent = cat + '（' + count + ' 题' + (count > CATEGORY_MAX ? '，随机抽 ' + CATEGORY_MAX + ' 题' : '') + '）';
    chip.addEventListener('click', () => startCategoryQuiz(cat));
    els.categoryList.appendChild(chip);
  });
}

/* ---------- 开始答题 ---------- */
function beginQuiz() {
  state.index = 0;
  state.records = {};
  state.drafts = {};
  state.remain = EXAM_MINUTES * 60;
  show('quiz');
  renderQuestion();
  updateProgress();
  startTimer();
}

function startTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.paused = false;
  updatePauseBtn();
  updateTimer();
  state.timerId = setInterval(tick, 1000);
}

function tick() {
  if (state.paused) return; // 双重保险：暂停时不递减
  state.remain--;
  if (state.remain <= 0) {
    state.remain = 0;
    updateTimer();
    clearInterval(state.timerId);
    state.timerId = null;
    alert('⏰ 时间到，已自动交卷！');
    finishQuiz();
    return;
  }
  updateTimer();
}

// 暂停 / 继续 计时（暂停期间答题仍可进行，但不计入用时）
function togglePause() {
  if (state.paused) {
    state.paused = false;
    if (!state.timerId) state.timerId = setInterval(tick, 1000);
  } else {
    state.paused = true;
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }
  updatePauseBtn();
}

function updatePauseBtn() {
  els.btnPause.textContent = state.paused ? '继续' : '暂停';
}

function updateTimer() {
  els.timer.textContent = fmtTime(state.remain);
  els.timer.classList.toggle('warn', state.remain <= 300 && state.remain > 60);
  els.timer.classList.toggle('danger', state.remain <= 60);
}

function stopTimer() {
  if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
}

/* ---------- 题目渲染 ---------- */
function renderQuestion() {
  const q = state.list[state.index];
  const n = state.list.length;
  const rec = state.records[state.index];

  els.qIndex.textContent = '第 ' + (state.index + 1) + ' / ' + n + ' 题';
  els.qCategory.textContent = q.category;
  els.qType.textContent = TYPE_NAMES[q.type] || q.type;

  // 代码块：用 textContent 注入，天然防转义问题
  if (q.code) {
    els.qCode.classList.remove('hidden');
    els.qCode.textContent = q.code;
  } else {
    els.qCode.classList.add('hidden');
    els.qCode.textContent = '';
  }

  els.qText.textContent = q.question;

  // 选项 / 输入区
  els.qOptions.innerHTML = '';
  els.qInput.classList.add('hidden');
  els.feedback.classList.add('hidden');
  els.feedback.innerHTML = '';

  if (q.type === 'blank') {
    els.qInput.classList.remove('hidden');
    els.blankAnswer.value = state.drafts[state.index] || '';
    if (rec && rec.submitted) els.blankAnswer.disabled = true; else els.blankAnswer.disabled = false;
    els.blankAnswer.focus();
  } else {
    const items = q.type === 'judge' ? ['对', '错'] : q.options;
    items.forEach((opt, i) => {
      const letter = String.fromCharCode(65 + i); // A B C D / 对=A 错=B
      const value = q.type === 'judge' ? opt : letter; // 判断题存真实答案值
      const div = document.createElement('div');
      div.className = 'option';
      div.dataset.value = value;
      const mark = document.createElement('span');
      mark.className = 'letter';
      mark.textContent = q.type === 'judge' ? (i === 0 ? '对' : '错') : letter;
      const text = document.createElement('span');
      text.textContent = opt;
      div.appendChild(mark);
      div.appendChild(text);

      // 已提交：锁定并标记正误
      if (rec && rec.submitted) {
        div.classList.add('disabled');
        if (q.answer === value) div.classList.add('correct');
        if (rec.answer === value && !rec.correct) div.classList.add('wrong');
      } else {
        const draft = state.drafts[state.index];
        if (draft === value) div.classList.add('selected');
        div.addEventListener('click', () => selectOption(div));
      }
      els.qOptions.appendChild(div);
    });
  }

  // 已提交：回显反馈
  if (rec && rec.submitted) {
    renderFeedback(q, rec.answer, rec.correct);
    els.btnSubmit.classList.add('hidden');
    els.btnNext.classList.remove('hidden');
    updateNextLabel();
  } else {
    els.btnSubmit.classList.remove('hidden');
    els.btnNext.classList.add('hidden');
  }

  els.btnPrev.disabled = state.index === 0;
}

function selectOption(el) {
  if (state.records[state.index] && state.records[state.index].submitted) return;
  els.qOptions.querySelectorAll('.option').forEach((o) => o.classList.remove('selected'));
  el.classList.add('selected');
  state.drafts[state.index] = el.dataset.value;
}

function getCurrentAnswer(q) {
  if (q.type === 'blank') return els.blankAnswer.value.trim();
  return state.drafts[state.index] || null;
}

/* ---------- 提交与判分 ---------- */
function submitAnswer() {
  const q = state.list[state.index];
  if (state.records[state.index] && state.records[state.index].submitted) return;

  const userAnswer = getCurrentAnswer(q);
  if (userAnswer === null || userAnswer === '') {
    alert('请先选择答案或填写答案再提交！');
    return;
  }

  const correct = isCorrect(q, userAnswer);
  state.records[state.index] = { answer: userAnswer, correct: correct, submitted: true };

  if (correct) removeWrong(q.id); else addWrong(q.id);

  // 锁定
  if (q.type === 'blank') {
    els.blankAnswer.disabled = true;
  } else {
    els.qOptions.querySelectorAll('.option').forEach((o) => {
      o.classList.add('disabled');
      if (q.answer === o.dataset.value) o.classList.add('correct');
      if (o.dataset.value === userAnswer && !correct) o.classList.add('wrong');
    });
  }

  renderFeedback(q, userAnswer, correct);
  els.btnSubmit.classList.add('hidden');
  els.btnNext.classList.remove('hidden');
  updateNextLabel();
  updateProgress();
}

function renderFeedback(q, userAnswer, correct) {
  els.feedback.classList.remove('hidden', 'good', 'bad');
  els.feedback.classList.add(correct ? 'good' : 'bad');

  let html = '';
  if (correct) {
    html += '<div class="fb-title">✅ 回答正确</div>';
  } else {
    html += '<div class="fb-title">❌ 回答错误</div>';
  }

  html += '<div class="fb-answer">';
  html += '你的答案：' + answerText(q, userAnswer) + '<br>';
  if (!correct) {
    html += '正确答案：<strong>' + (q.type === 'blank' ? q.answer.join(' / ') : q.answer + '. ' + (q.options ? q.options[q.answer.charCodeAt(0) - 65] : '')) + '</strong>';
  }
  html += '</div>';

  // 原因解析：答错必须显示（本网站无论对错都显示，便于复习）
  html += '<div class="fb-reason">📖 <b>解析：</b>' + q.explanation + '</div>';
  els.feedback.innerHTML = html;
}

function updateNextLabel() {
  const last = state.index === state.list.length - 1;
  els.btnNext.textContent = last ? '查看成绩 →' : '下一题 →';
}

function updateProgress() {
  const done = Object.values(state.records).filter((r) => r.submitted).length;
  const total = state.list.length;
  els.progressFill.style.width = (total ? (done / total) * 100 : 0) + '%';
  els.progressText.textContent = done + ' / ' + total;
}

/* ---------- 导航 ---------- */
function nextQuestion() {
  const last = state.index === state.list.length - 1;
  if (last) { finishQuiz(); return; }
  state.index++;
  renderQuestion();
}

function prevQuestion() {
  if (state.index > 0) { state.index--; renderQuestion(); }
}

/* ---------- 交卷 / 结果 ---------- */
function finishQuiz() {
  stopTimer();
  const total = state.list.length;
  // 未提交的题记入错题（未作答）
  for (let i = 0; i < total; i++) {
    if (!state.records[i] || !state.records[i].submitted) {
      state.records[i] = { answer: '', correct: false, submitted: false };
    }
  }
  renderResult();
  show('result');
}

function renderResult() {
  const total = state.list.length;
  let correct = 0;
  const catStat = {};

  for (let i = 0; i < total; i++) {
    const q = state.list[i];
    const rec = state.records[i];
    if (rec.correct) correct++;
    if (!catStat[q.category]) catStat[q.category] = { c: 0, n: 0 };
    catStat[q.category].n++;
    if (rec.correct) catStat[q.category].c++;
  }

  const pct = total ? Math.round((correct / total) * 100) : 0;
  els.scoreNum.textContent = pct;
  els.scoreRing.style.setProperty('--score', pct);
  els.statTotal.textContent = total;
  els.statCorrect.textContent = correct;
  els.statWrong.textContent = total - correct;

  // 分类正确率
  els.catStatList.innerHTML = '';
  Object.keys(catStat).forEach((cat) => {
    const v = catStat[cat];
    const p = v.n ? Math.round((v.c / v.n) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'cat-stat';
    row.innerHTML = '<span>' + cat + '</span>' +
      '<div class="bar"><div style="width:' + p + '%"></div></div>' +
      '<span class="pct">' + v.c + '/' + v.n + ' (' + p + '%)</span>';
    els.catStatList.appendChild(row);
  });

  // 错题回顾
  const wrongItems = [];
  for (let i = 0; i < total; i++) {
    if (!state.records[i].correct) wrongItems.push({ q: state.list[i], rec: state.records[i] });
  }
  els.wrongList.innerHTML = '';
  els.wrongEmpty.classList.toggle('hidden', wrongItems.length > 0);
  wrongItems.forEach(({ q, rec }) => {
    const div = document.createElement('div');
    div.className = 'wrong-item';
    let html = '<div class="w-meta"><span>' + q.category + '</span><span>' + (TYPE_NAMES[q.type] || q.type) + '</span></div>';
    html += '<div class="w-question">' + (state.list.indexOf(q) + 1) + '. ' + q.question + '</div>';
    if (q.code) html += '<div class="w-code"></div>';
    html += '<div class="w-yours">你的答案：' + answerText(q, rec.answer) + '</div>';
    html += '<div class="w-right">正确答案：' + (q.type === 'blank' ? q.answer.join(' / ') : q.answer + (q.options ? '. ' + q.options[q.answer.charCodeAt(0) - 65] : '')) + '</div>';
    html += '<div class="w-reason"><b>解析：</b>' + q.explanation + '</div>';
    div.innerHTML = html;
    if (q.code) div.querySelector('.w-code').textContent = q.code;
    els.wrongList.appendChild(div);
  });

  // 用时
  const elapsed = EXAM_MINUTES * 60 - state.remain;
  els.statTime.textContent = fmtTime(elapsed);
}

/* ---------- 事件绑定 ---------- */
document.querySelectorAll('.mode-card').forEach((btn) => {
  btn.addEventListener('click', () => startMode(btn.dataset.mode));
});
els.btnCancelCategory.addEventListener('click', () => els.categoryPicker.classList.add('hidden'));
els.btnSubmit.addEventListener('click', submitAnswer);
els.btnNext.addEventListener('click', nextQuestion);
els.btnPrev.addEventListener('click', prevQuestion);
els.btnPause.addEventListener('click', togglePause);
els.btnQuit.addEventListener('click', quitQuiz);
els.btnFinish.addEventListener('click', () => {
  const unanswered = state.list.length - Object.values(state.records).filter((r) => r.submitted).length;
  if (confirm('确定要交卷吗？' + (unanswered > 0 ? '还有 ' + unanswered + ' 题未作答（将记为错误）。' : ''))) {
    finishQuiz();
  }
});
els.blankAnswer.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (!(state.records[state.index] && state.records[state.index].submitted)) submitAnswer();
  }
});
els.btnAgain.addEventListener('click', () => startMode('random'));
els.btnRetryWrong.addEventListener('click', () => startMode('wrong'));
els.btnHome.addEventListener('click', () => {
  stopTimer();
  show('start');
});

/* ---------- 初始化 ---------- */
els.totalCount.textContent = QUESTIONS.length;
refreshWrongCount();
show('start');
})();
