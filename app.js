'use strict';
/* Sotota Pre-Cadet School — ফ্রি স্কুল অ্যাপ (প্রথম সংস্করণ)
   সব তথ্য এই ডিভাইসের localStorage-এ থাকে। অনলাইন সিঙ্ক পরের ধাপে। */

const CLASSES = ['PLAY', 'NURSERY', 'CADET-1', 'CADET-2', 'CADET-3', 'CADET-4', 'CADET-5'];
const DAYS = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার'];
const PERIODS = [1, 2, 3, 4, 5, 6];
const NCTB_URL = 'https://nctb.gov.bd/';
const LS_KEY = 'sototaSchoolAppV1';

const DEFAULT_SUBJECTS = {
  'PLAY':    [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['ছড়া ও গান', 50], ['হাতের লেখা', 50]],
  'NURSERY': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]],
  'CADET-1': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['সাধারণ জ্ঞান', 50], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]],
  'CADET-2': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['সাধারণ জ্ঞান', 50], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]],
  'CADET-3': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['বিজ্ঞান', 100], ['বাংলাদেশ ও বিশ্বপরিচয়', 100], ['ইসলাম শিক্ষা', 100], ['হিন্দুধর্ম শিক্ষা', 100], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]],
  'CADET-4': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['বিজ্ঞান', 100], ['বাংলাদেশ ও বিশ্বপরিচয়', 100], ['ইসলাম শিক্ষা', 100], ['হিন্দুধর্ম শিক্ষা', 100], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]],
  'CADET-5': [['বাংলা', 100], ['ইংরেজি', 100], ['গণিত', 100], ['বিজ্ঞান', 100], ['বাংলাদেশ ও বিশ্বপরিচয়', 100], ['ইসলাম শিক্ষা', 100], ['হিন্দুধর্ম শিক্ষা', 100], ['আরবি/কুরআন', 50], ['হাতের লেখা', 50]]
};

/* NCTB বোর্ড বই (শ্রেণি ১–৫)। PDF সরাসরি লিংক যাচাই করা যায়নি বলে
   প্রতিটি বই NCTB-র অফিসিয়াল সাইটে লিংক করা — সেখান থেকে PDF নামাতে হবে। */
const BOARD_BOOKS = {
  '১': ['আমার বাংলা বই', 'English for Today', 'প্রাথমিক গণিত'],
  '২': ['আমার বাংলা বই', 'English for Today', 'প্রাথমিক গণিত'],
  '৩': ['আমার বাংলা বই', 'English for Today', 'প্রাথমিক গণিত', 'প্রাথমিক বিজ্ঞান', 'বাংলাদেশ ও বিশ্বপরিচয়', 'ইসলাম শিক্ষা', 'হিন্দুধর্ম শিক্ষা', 'বৌদ্ধধর্ম শিক্ষা', 'খ্রিষ্টধর্ম শিক্ষা'],
  '৪': ['আমার বাংলা বই', 'English for Today', 'প্রাথমিক গণিত', 'প্রাথমিক বিজ্ঞান', 'বাংলাদেশ ও বিশ্বপরিচয়', 'ইসলাম শিক্ষা', 'হিন্দুধর্ম শিক্ষা', 'বৌদ্ধধর্ম শিক্ষা', 'খ্রিষ্টধর্ম শিক্ষা'],
  '৫': ['আমার বাংলা বই', 'English for Today', 'প্রাথমিক গণিত', 'প্রাথমিক বিজ্ঞান', 'বাংলাদেশ ও বিশ্বপরিচয়', 'ইসলাম শিক্ষা', 'হিন্দুধর্ম শিক্ষা', 'বৌদ্ধধর্ম শিক্ষা', 'খ্রিষ্টধর্ম শিক্ষা']
};

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
function bn(n) {
  if (n === null || n === undefined || n === '') return '';
  return String(n).replace(/[0-9]/g, (d) => BN_DIGITS[+d]);
}
function esc(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function fmtDate(iso) {
  if (!iso) return '';
  const p = iso.split('-');
  return p.length === 3 ? bn(p[2]) + '/' + bn(p[1]) + '/' + bn(p[0]) : iso;
}

/* ---------- গ্রেড / GPA / মেধা ---------- */
function gradeFromPercent(p) {
  if (p >= 80) return { grade: 'A+', point: 5 };
  if (p >= 60) return { grade: 'A', point: 4 };
  if (p >= 40) return { grade: 'B', point: 3 };
  if (p >= 33) return { grade: 'C', point: 2 };
  return { grade: 'F', point: 0 };
}
function isHandwriting(name) { return /হাতের|handwriting/i.test(name || ''); }

/* একজন শিক্ষার্থীর রেজাল্ট হিসাব। marksForStudent = { বিষয়: {model, sem} } */
function computeResult(subjects, marksForStudent) {
  const rows = [];
  let total = 0, pointSum = 0, counted = 0, handwriting = 0, failed = 0;
  (subjects || []).forEach((sub) => {
    const m = (marksForStudent || {})[sub.name];
    const has = m && (m.model !== '' && m.model !== null && m.model !== undefined ||
                      m.sem !== '' && m.sem !== null && m.sem !== undefined);
    if (!has) { rows.push({ subject: sub.name, full: sub.full, model: '', sem: '', total: null, grade: '', point: null }); return; }
    const model = Number(m.model) || 0;
    const sem = Number(m.sem) || 0;
    const t = model + sem;
    const pct = sub.full > 0 ? (t / sub.full) * 100 : 0;
    const g = gradeFromPercent(pct);
    rows.push({ subject: sub.name, full: sub.full, model, sem, total: t, grade: g.grade, point: g.point });
    total += t; pointSum += g.point; counted++;
    if (g.grade === 'F') failed++;
    if (isHandwriting(sub.name)) handwriting = t;
  });
  const hasMarks = counted > 0;
  return {
    rows, total, handwriting, hasMarks,
    gpa: hasMarks ? Math.round((pointSum / counted) * 100) / 100 : null,
    passed: hasMarks && failed === 0,
    failedSubjects: failed
  };
}

/* মেধা তালিকা: পাস আগে, GPA বেশি আগে, সমান GPA-তে মোট বেশি আগে,
   সমান মোটে হাতের লেখা বেশি আগে, তবু সমান হলে একই মেধা (dense)।
   নম্বর না থাকলে মেধা নেই। */
function meritList(students, subjects, marksByStudent) {
  const items = students.map((st) => {
    const r = computeResult(subjects, (marksByStudent || {})[st.id]);
    return Object.assign({ student: st }, r);
  });
  const withMarks = items.filter((i) => i.hasMarks);
  withMarks.sort((a, b) =>
    (b.passed - a.passed) ||
    (b.gpa - a.gpa) ||
    (b.total - a.total) ||
    (b.handwriting - a.handwriting) ||
    (a.student.roll - b.student.roll));
  let merit = 0, prevKey = null;
  withMarks.forEach((i) => {
    const key = [i.passed, i.gpa, i.total, i.handwriting].join('|');
    if (key !== prevKey) { merit++; prevKey = key; }
    i.merit = merit;
  });
  items.filter((i) => !i.hasMarks).forEach((i) => { i.merit = null; });
  return withMarks.concat(items.filter((i) => !i.hasMarks));
}

/* সিট প্ল্যানে ক্লাস মিশিয়ে রোল সাজানো (round-robin) */
function mixSeatStudents(classStudentLists) {
  const queues = classStudentLists.map((l) => l.slice().sort((a, b) => a.roll - b.roll));
  const out = [];
  let added = true;
  while (added) {
    added = false;
    queues.forEach((q) => { if (q.length) { out.push(q.shift()); added = true; } });
  }
  return out;
}

/* ---------- ডেমো ডেটা ---------- */
function seedDB() {
  const subjects = {};
  CLASSES.forEach((c) => { subjects[c] = DEFAULT_SUBJECTS[c].map(([name, full]) => ({ name, full })); });
  const students = [];
  CLASSES.forEach((c) => {
    for (let r = 1; r <= 3; r++) {
      students.push({
        id: uid() + c + r, name: 'ডেমো শিক্ষার্থী ' + bn(r) + ' (' + c + ')',
        cls: c, roll: r, guardian: 'ডেমো অভিভাবক', mobile: '01700000000', demo: true
      });
    }
  });
  const routine = {};
  CLASSES.forEach((c) => {
    routine[c] = {};
    DAYS.forEach((d, di) => {
      routine[c][d] = {};
      PERIODS.forEach((p) => {
        const subs = subjects[c];
        routine[c][d][p] = subs[(di + p - 1) % subs.length].name;
      });
    });
  });
  return {
    settings: {
      school: 'Sotota Pre-Cadet School', address: 'Nolin Bazar, Gopalpur, Tangail',
      adminPin: '1234', teacherPin: '1111', guardianPin: '0000',
      resultPublished: false
    },
    subjects, students, routine,
    teachers: [
      { id: uid() + 't1', name: 'ডেমো শিক্ষক ১', subject: 'বাংলা', mobile: '01700000001', demo: true },
      { id: uid() + 't2', name: 'ডেমো শিক্ষক ২', subject: 'ইংরেজি', mobile: '01700000002', demo: true },
      { id: uid() + 't3', name: 'ডেমো শিক্ষক ৩', subject: 'গণিত', mobile: '01700000003', demo: true }
    ],
    attendance: {},
    diary: [{
      id: uid() + 'd1', date: todayStr(), cls: 'CADET-1', subject: 'বাংলা',
      classwork: 'ডেমো: পাঠ বইয়ের ১ম পৃষ্ঠা পড়া হয়েছে।',
      homework: 'ডেমো: বাড়ির কাজ — ৫টি শব্দ খাতায় লিখবে।'
    }],
    notices: [{
      id: uid() + 'n1', date: todayStr(), title: 'ডেমো নোটিশ',
      body: 'এটি একটি ডেমো নোটিশ। অ্যাডমিন প্যানেল থেকে আসল নোটিশ যোগ করুন।'
    }],
    exams: [{ id: 'exam1', name: '৩য় সেমিস্টার পরীক্ষা' }, { id: 'exam2', name: 'মডেল টেস্ট' }],
    marks: {},
    questions: [
      { id: uid() + 'q1', cls: 'CADET-3', subject: 'গণিত', chapter: 'নমুনা অধ্যায়', type: 'mcq',
        text: '(নমুনা প্রশ্ন) ২৫ + ১৭ = কত?', options: ['৩২', '৪২', '৫২', '৪০'], answer: '৪২', marks: 1, sample: true },
      { id: uid() + 'q2', cls: 'CADET-3', subject: 'বাংলা', chapter: 'নমুনা অধ্যায়', type: 'short',
        text: '(নমুনা প্রশ্ন) তোমার প্রিয় বইয়ের নাম লেখো।', options: [], answer: 'নিজের পছন্দমতো উত্তর', marks: 2, sample: true },
      { id: uid() + 'q3', cls: 'CADET-5', subject: 'ইংরেজি', chapter: 'নমুনা অধ্যায়', type: 'mcq',
        text: '(নমুনা প্রশ্ন) Which one is a fruit?', options: ['Table', 'Mango', 'Chair', 'Book'], answer: 'Mango', marks: 1, sample: true },
      { id: uid() + 'q4', cls: 'CADET-5', subject: 'বিজ্ঞান', chapter: 'নমুনা অধ্যায়', type: 'creative',
        text: '(নমুনা প্রশ্ন) পানি কেন আমাদের জন্য জরুরি, ৩টি কারণ লেখো।', options: [], answer: 'পান করা, রান্না, পরিষ্কার-পরিচ্ছন্নতা ইত্যাদি', marks: 5, sample: true }
    ]
  };
}

/* ---------- স্টোরেজ ---------- */
let DB = null;
function loadDB() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { DB = JSON.parse(raw); return; }
  } catch (e) { /* নতুন ডেমো ডেটা বসবে */ }
  DB = seedDB();
  saveDB();
}
function saveDB() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(DB)); } catch (e) { toast('ডেটা সেভ করা গেল না — ফোনের জায়গা খালি করুন'); }
}
function studentsOf(cls) {
  return DB.students.filter((s) => s.cls === cls).sort((a, b) => a.roll - b.roll);
}
function studentById(id) { return DB.students.find((s) => s.id === id); }

/* ---------- সেশন / রোল ---------- */
let session = null; /* {role:'admin'|'teacher'|'guardian', studentId?} */
const ROLE_LABEL = { admin: 'অ্যাডমিন', teacher: 'শিক্ষক', guardian: 'অভিভাবক' };
const NAV = {
  admin:    [['dashboard', 'ড্যাশবোর্ড'], ['students', 'শিক্ষার্থী'], ['teachers', 'শিক্ষক'], ['attendance', 'হাজিরা'],
             ['diary', 'ডায়েরি'], ['notices', 'নোটিশ'], ['routine', 'রুটিন'], ['marks', 'নম্বর'], ['result', 'রেজাল্ট'],
             ['books', 'বোর্ড বই'], ['questions', 'প্রশ্ন তৈরি'], ['admit', 'এডমিট কার্ড'], ['seat', 'সিট প্ল্যান'], ['settings', 'সেটিংস']],
  teacher:  [['dashboard', 'ড্যাশবোর্ড'], ['attendance', 'হাজিরা'], ['diary', 'ডায়েরি'], ['notices', 'নোটিশ'],
             ['routine', 'রুটিন'], ['marks', 'নম্বর'], ['result', 'রেজাল্ট'], ['books', 'বোর্ড বই'], ['questions', 'প্রশ্ন তৈরি']],
  guardian: [['dashboard', 'হোম'], ['myattendance', 'হাজিরা'], ['diary', 'ডায়েরি/বাড়ির কাজ'], ['notices', 'নোটিশ'],
             ['routine', 'রুটিন'], ['result', 'রেজাল্ট'], ['books', 'বোর্ড বই']]
};
let currentView = 'dashboard';
const ui = {}; /* ভিউয়ের অস্থায়ী অবস্থা (ফিল্টার ইত্যাদি) */

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._h);
  toast._h = setTimeout(() => t.classList.add('hidden'), 2600);
}
function el(html) {
  const d = document.createElement('div');
  d.innerHTML = html;
  return d;
}
function classOptions(selected) {
  return CLASSES.map((c) => '<option value="' + c + '"' + (c === selected ? ' selected' : '') + '>' + c + '</option>').join('');
}
function examOptions(selected) {
  return DB.exams.map((e) => '<option value="' + e.id + '"' + (e.id === selected ? ' selected' : '') + '>' + esc(e.name) + '</option>').join('');
}
function examName(id) {
  const e = DB.exams.find((x) => x.id === id);
  return e ? e.name : '';
}
function printHTML(html) {
  document.getElementById('printArea').innerHTML = html;
  setTimeout(() => window.print(), 60);
}
function sheetHead(title) {
  return '<div class="sheet-head"><div class="sn">' + esc(DB.settings.school) + '</div>' +
    '<div class="sa">' + esc(DB.settings.address) + '</div>' +
    '<div class="st">' + esc(title) + '</div></div>';
}

/* ---------- লগইন ---------- */
let loginRole = 'admin';
function renderLogin(errorMsg) {
  document.getElementById('topbar').classList.add('hidden');
  document.getElementById('mainNav').classList.add('hidden');
  document.getElementById('appFooter').classList.add('hidden');
  const v = document.getElementById('view');
  const guardianFields = loginRole === 'guardian'
    ? '<label class="f">শ্রেণি</label><select id="lgCls">' + classOptions('CADET-1') + '</select>' +
      '<label class="f">রোল নম্বর</label><input type="number" id="lgRoll" inputmode="numeric" placeholder="যেমন: 1">'
    : '';
  v.innerHTML =
    '<div class="login-wrap"><div class="login-card">' +
    '<img src="logo.png" class="login-logo" alt="Sotota logo">' +
    '<h1>' + esc(DB.settings.school) + '</h1>' +
    '<p class="addr">' + esc(DB.settings.address) + '</p>' +
    '<div class="role-tabs">' +
    ['admin', 'teacher', 'guardian'].map((r) =>
      '<button type="button" data-role="' + r + '" class="' + (loginRole === r ? 'active' : '') + '">' + ROLE_LABEL[r] + '</button>').join('') +
    '</div>' + guardianFields +
    '<label class="f">PIN নম্বর</label>' +
    '<input type="password" id="lgPin" inputmode="numeric" autocomplete="off" placeholder="PIN দিন">' +
    (errorMsg ? '<div class="error">' + esc(errorMsg) + '</div>' : '') +
    '<div class="actions"><button class="btn btn-block" id="lgBtn" type="button">প্রবেশ করুন</button></div>' +
    '<div class="demo-hint"><strong>টেস্ট করার PIN:</strong><br>' +
    'অ্যাডমিন: <strong>1234</strong> &nbsp;•&nbsp; শিক্ষক: <strong>1111</strong><br>' +
    'অভিভাবক: শ্রেণি + রোল + PIN <strong>0000</strong> (ডেমো শিক্ষার্থী রোল ১–৩)<br>' +
    'PIN সেটিংস থেকে বদলানো যাবে।</div>' +
    '<p style="color:var(--muted);font-size:13.5px;margin:14px 0 0">এই সংস্করণে সব তথ্য এই ফোনেই থাকে। অনলাইন সিঙ্ক পরের ধাপে আসবে।</p>' +
    '</div></div>';
  v.querySelectorAll('.role-tabs button').forEach((b) => {
    b.addEventListener('click', () => { loginRole = b.dataset.role; renderLogin(); });
  });
  const doLogin = () => {
    const pin = document.getElementById('lgPin').value.trim();
    if (loginRole === 'admin' && pin === DB.settings.adminPin) return startSession({ role: 'admin' });
    if (loginRole === 'teacher' && pin === DB.settings.teacherPin) return startSession({ role: 'teacher' });
    if (loginRole === 'guardian' && pin === DB.settings.guardianPin) {
      const cls = document.getElementById('lgCls').value;
      const roll = Number(document.getElementById('lgRoll').value);
      const st = DB.students.find((s) => s.cls === cls && s.roll === roll);
      if (st) return startSession({ role: 'guardian', studentId: st.id });
      return renderLogin('এই শ্রেণি ও রোলের শিক্ষার্থী পাওয়া যায়নি।');
    }
    renderLogin('PIN ভুল হয়েছে। আবার চেষ্টা করুন।');
  };
  document.getElementById('lgBtn').addEventListener('click', doLogin);
  document.getElementById('lgPin').addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); });
}
function startSession(s) {
  session = s;
  try { sessionStorage.setItem('sototaSession', JSON.stringify(s)); } catch (e) {}
  currentView = 'dashboard';
  renderShell();
}
function logout() {
  session = null;
  try { sessionStorage.removeItem('sototaSession'); } catch (e) {}
  renderLogin();
}

/* ---------- শেল / নেভিগেশন ---------- */
function renderShell() {
  document.getElementById('topbar').classList.remove('hidden');
  document.getElementById('mainNav').classList.remove('hidden');
  document.getElementById('appFooter').classList.remove('hidden');
  document.getElementById('schoolName').textContent = DB.settings.school;
  document.getElementById('schoolAddr').textContent = DB.settings.address;
  document.getElementById('roleBadge').textContent = ROLE_LABEL[session.role];
  const nav = document.getElementById('mainNav');
  nav.innerHTML = NAV[session.role].map(([key, label]) =>
    '<button type="button" class="nav-btn' + (key === currentView ? ' active' : '') + '" data-view="' + key + '">' + label + '</button>').join('');
  nav.querySelectorAll('.nav-btn').forEach((b) => {
    b.addEventListener('click', () => {
      if (currentView === b.dataset.view) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      currentView = b.dataset.view;
      nav.querySelectorAll('.nav-btn').forEach((x) => x.classList.toggle('active', x === b));
      b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      renderView();
      window.scrollTo(0, 0);
    });
  });
  renderView();
}
function go(view) {
  currentView = view;
  document.querySelectorAll('#mainNav .nav-btn').forEach((x) => x.classList.toggle('active', x.dataset.view === view));
  renderView();
  window.scrollTo(0, 0);
}
function renderView() {
  const views = {
    dashboard: viewDashboard, students: viewStudents, teachers: viewTeachers,
    attendance: viewAttendance, myattendance: viewMyAttendance, diary: viewDiary,
    notices: viewNotices, routine: viewRoutine, marks: viewMarks, result: viewResult,
    books: viewBooks, questions: viewQuestions, admit: viewAdmit, seat: viewSeat,
    settings: viewSettings
  };
  const vEl = document.getElementById('view');
  (views[currentView] || viewDashboard)(vEl);
  vEl.classList.remove('view-enter');
  void vEl.offsetWidth;
  vEl.classList.add('view-enter');
}
function pageHead(title, sub) {
  return '<h1 class="page-title">' + esc(title) + '</h1>' + (sub ? '<p class="page-sub">' + esc(sub) + '</p>' : '');
}

/* ---------- ড্যাশবোর্ড ---------- */
function todayAttendancePercent() {
  const date = todayStr();
  let present = 0, total = 0;
  CLASSES.forEach((c) => {
    const rec = DB.attendance[date + '|' + c] || {};
    Object.values(rec).forEach((v) => { total++; if (v === 'P') present++; });
  });
  return total ? Math.round((present / total) * 100) : null;
}
function viewDashboard(v) {
  if (session.role === 'guardian') return viewGuardianHome(v);
  const pct = todayAttendancePercent();
  const latest = DB.notices.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const quick = NAV[session.role].filter(([k]) => k !== 'dashboard' && k !== 'settings').slice(0, 10);
  v.innerHTML = pageHead('ড্যাশবোর্ড', 'আজ: ' + fmtDate(todayStr())) +
    '<div class="notice-bar">ℹ️ এই সংস্করণে তথ্য এই ফোনেই থাকে (অনলাইন সিঙ্ক পরের ধাপে)। ' +
    'রেজাল্ট এখন <strong>' + (DB.settings.resultPublished ? 'প্রকাশিত' : 'অপ্রকাশিত') + '</strong> আছে।</div>' +
    '<div class="grid grid-2">' +
    '<div class="card stat"><div class="num">' + bn(DB.students.length) + '</div><div class="lbl">মোট শিক্ষার্থী</div></div>' +
    '<div class="card stat"><div class="num">' + bn(DB.teachers.length) + '</div><div class="lbl">মোট শিক্ষক</div></div>' +
    '<div class="card stat"><div class="num">' + (pct === null ? '—' : bn(pct) + '%') + '</div><div class="lbl">আজকের হাজিরা</div></div>' +
    '<div class="card stat"><div class="num">' + bn(DB.notices.length) + '</div><div class="lbl">নোটিশ</div></div>' +
    '</div>' +
    '<div class="card"><h2>দ্রুত যান</h2><div class="quick">' +
    quick.map(([k, label]) => '<button type="button" data-go="' + k + '">' + label + '</button>').join('') +
    '</div></div>' +
    '<div class="card"><h2>সর্বশেষ নোটিশ</h2>' +
    (latest.length ? latest.map((n) =>
      '<div class="list-item"><div><div class="main">' + esc(n.title) + '</div>' +
      '<div class="sub">' + fmtDate(n.date) + ' • ' + esc(n.body) + '</div></div></div>').join('')
      : '<div class="empty">কোনো নোটিশ নেই</div>') +
    '</div>';
  v.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
}
function viewGuardianHome(v) {
  const st = studentById(session.studentId);
  if (!st) { v.innerHTML = '<div class="card empty">শিক্ষার্থীর তথ্য পাওয়া যায়নি।</div>'; return; }
  const att = attendanceSummary(st.id);
  const diary = DB.diary.filter((d) => d.cls === st.cls).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const notices = DB.notices.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  v.innerHTML = pageHead('আসসালামু আলাইকুম', st.name + ' • ' + st.cls + ' • রোল ' + bn(st.roll)) +
    '<div class="grid grid-2">' +
    '<div class="card stat"><div class="num">' + (att.percent === null ? '—' : bn(att.percent) + '%') + '</div><div class="lbl">উপস্থিতি (' + bn(att.present) + '/' + bn(att.total) + ' দিন)</div></div>' +
    '<div class="card stat"><div class="num">' + (DB.settings.resultPublished ? '✓' : '—') + '</div><div class="lbl">রেজাল্ট ' + (DB.settings.resultPublished ? 'প্রকাশিত' : 'এখনো প্রকাশ হয়নি') + '</div></div>' +
    '</div>' +
    '<div class="card"><h2>সর্বশেষ ডায়েরি / বাড়ির কাজ</h2>' +
    (diary.length ? diary.map(diaryItemHTML).join('') : '<div class="empty">ডায়েরি নেই</div>') + '</div>' +
    '<div class="card"><h2>নোটিশ</h2>' +
    (notices.length ? notices.map((n) =>
      '<div class="list-item"><div><div class="main">' + esc(n.title) + '</div>' +
      '<div class="sub">' + fmtDate(n.date) + ' • ' + esc(n.body) + '</div></div></div>').join('')
      : '<div class="empty">কোনো নোটিশ নেই</div>') + '</div>';
}

/* ---------- শিক্ষার্থী ---------- */
function viewStudents(v) {
  const cls = ui.stuCls || 'CADET-1';
  const q = (ui.stuQ || '').trim();
  const edit = ui.stuEdit ? studentById(ui.stuEdit) : null;
  let list = DB.students.filter((s) => (cls === 'ALL' || s.cls === cls) &&
    (!q || s.name.includes(q) || String(s.roll) === q));
  list.sort((a, b) => a.cls.localeCompare(b.cls) || a.roll - b.roll);
  v.innerHTML = pageHead('শিক্ষার্থী', 'মোট ' + bn(DB.students.length) + ' জন') +
    '<div class="card"><h2>' + (edit ? 'শিক্ষার্থী বদলান' : 'নতুন শিক্ষার্থী যোগ করুন') + '</h2>' +
    '<label class="f">নাম</label><input type="text" id="stName" value="' + esc(edit ? edit.name : '') + '" placeholder="শিক্ষার্থীর নাম">' +
    '<div class="row"><div><label class="f">শ্রেণি</label><select id="stCls">' + classOptions(edit ? edit.cls : cls === 'ALL' ? 'CADET-1' : cls) + '</select></div>' +
    '<div><label class="f">রোল</label><input type="number" id="stRoll" inputmode="numeric" value="' + (edit ? edit.roll : '') + '"></div></div>' +
    '<label class="f">অভিভাবকের নাম</label><input type="text" id="stGuardian" value="' + esc(edit ? edit.guardian : '') + '">' +
    '<label class="f">অভিভাবকের মোবাইল</label><input type="tel" id="stMobile" inputmode="tel" value="' + esc(edit ? edit.mobile : '') + '" placeholder="01XXXXXXXXX">' +
    '<div class="actions"><button class="btn" id="stSave" type="button">' + (edit ? 'সেভ করুন' : 'যোগ করুন') + '</button>' +
    (edit ? '<button class="btn btn-secondary" id="stCancel" type="button">বাতিল</button>' : '') + '</div></div>' +
    '<div class="card"><h2>তালিকা</h2>' +
    '<div class="row"><div><label class="f">শ্রেণি</label><select id="stFilterCls">' +
    '<option value="ALL"' + (cls === 'ALL' ? ' selected' : '') + '>সব শ্রেণি</option>' + classOptions(cls) + '</select></div>' +
    '<div><label class="f">খুঁজুন (নাম/রোল)</label><input type="text" id="stSearch" value="' + esc(q) + '"></div></div>' +
    (list.length ? list.map((s) =>
      '<div class="list-item"><div><div class="main">' + esc(s.name) + (s.demo ? ' <span class="badge demo">ডেমো</span>' : '') + '</div>' +
      '<div class="sub">' + s.cls + ' • রোল ' + bn(s.roll) + ' • অভিভাবক: ' + esc(s.guardian || '-') + ' • ' + bn(s.mobile || '-') + '</div></div>' +
      '<div class="row shrink" style="flex:none"><button class="btn btn-secondary btn-small" data-edit="' + s.id + '" type="button">বদলান</button>' +
      '<button class="btn btn-danger btn-small" data-del="' + s.id + '" type="button">মুছুন</button></div></div>').join('')
      : '<div class="empty">শিক্ষার্থী নেই</div>') +
    '</div>';
  document.getElementById('stFilterCls').addEventListener('change', (e) => { ui.stuCls = e.target.value; renderView(); });
  document.getElementById('stSearch').addEventListener('input', (e) => {
    ui.stuQ = e.target.value;
    clearTimeout(ui._stT);
    ui._stT = setTimeout(() => { renderView(); const i = document.getElementById('stSearch'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 350);
  });
  document.getElementById('stSave').addEventListener('click', () => {
    const name = document.getElementById('stName').value.trim();
    const sCls = document.getElementById('stCls').value;
    const roll = Number(document.getElementById('stRoll').value);
    if (!name || !roll) return toast('নাম ও রোল দিন');
    const dup = DB.students.find((s) => s.cls === sCls && s.roll === roll && s.id !== (edit && edit.id));
    if (dup) return toast('এই শ্রেণিতে এই রোল আগেই আছে: ' + dup.name);
    const data = {
      name, cls: sCls, roll,
      guardian: document.getElementById('stGuardian').value.trim(),
      mobile: document.getElementById('stMobile').value.trim()
    };
    if (edit) { Object.assign(edit, data); delete edit.demo; ui.stuEdit = null; toast('শিক্ষার্থী বদলানো হয়েছে'); }
    else { DB.students.push(Object.assign({ id: uid() }, data)); toast('শিক্ষার্থী যোগ হয়েছে'); }
    ui.stuCls = sCls;
    saveDB(); renderView();
  });
  const cancel = document.getElementById('stCancel');
  if (cancel) cancel.addEventListener('click', () => { ui.stuEdit = null; renderView(); });
  v.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => { ui.stuEdit = b.dataset.edit; renderView(); window.scrollTo(0, 0); }));
  v.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    const s = studentById(b.dataset.del);
    if (confirm(s.name + ' (' + s.cls + ', রোল ' + s.roll + ') মুছে ফেলবেন?')) {
      DB.students = DB.students.filter((x) => x.id !== s.id);
      saveDB(); renderView(); toast('মুছে ফেলা হয়েছে');
    }
  }));
}

/* ---------- শিক্ষক ---------- */
function viewTeachers(v) {
  const edit = ui.teaEdit ? DB.teachers.find((t) => t.id === ui.teaEdit) : null;
  v.innerHTML = pageHead('শিক্ষক', 'মোট ' + bn(DB.teachers.length) + ' জন') +
    '<div class="card"><h2>' + (edit ? 'শিক্ষক বদলান' : 'নতুন শিক্ষক যোগ করুন') + '</h2>' +
    '<label class="f">নাম</label><input type="text" id="teName" value="' + esc(edit ? edit.name : '') + '">' +
    '<div class="row"><div><label class="f">বিষয়</label><input type="text" id="teSubject" value="' + esc(edit ? edit.subject : '') + '" placeholder="যেমন: গণিত"></div>' +
    '<div><label class="f">মোবাইল</label><input type="tel" id="teMobile" inputmode="tel" value="' + esc(edit ? edit.mobile : '') + '"></div></div>' +
    '<div class="actions"><button class="btn" id="teSave" type="button">' + (edit ? 'সেভ করুন' : 'যোগ করুন') + '</button>' +
    (edit ? '<button class="btn btn-secondary" id="teCancel" type="button">বাতিল</button>' : '') + '</div></div>' +
    '<div class="card"><h2>তালিকা</h2>' +
    (DB.teachers.length ? DB.teachers.map((t) =>
      '<div class="list-item"><div><div class="main">' + esc(t.name) + (t.demo ? ' <span class="badge demo">ডেমো</span>' : '') + '</div>' +
      '<div class="sub">বিষয়: ' + esc(t.subject || '-') + ' • ' + bn(t.mobile || '-') + '</div></div>' +
      '<div class="row shrink" style="flex:none"><button class="btn btn-secondary btn-small" data-edit="' + t.id + '" type="button">বদলান</button>' +
      '<button class="btn btn-danger btn-small" data-del="' + t.id + '" type="button">মুছুন</button></div></div>').join('')
      : '<div class="empty">শিক্ষক নেই</div>') + '</div>';
  document.getElementById('teSave').addEventListener('click', () => {
    const name = document.getElementById('teName').value.trim();
    if (!name) return toast('শিক্ষকের নাম দিন');
    const data = { name, subject: document.getElementById('teSubject').value.trim(), mobile: document.getElementById('teMobile').value.trim() };
    if (edit) { Object.assign(edit, data); delete edit.demo; ui.teaEdit = null; }
    else DB.teachers.push(Object.assign({ id: uid() }, data));
    saveDB(); renderView(); toast('সেভ হয়েছে');
  });
  const cancel = document.getElementById('teCancel');
  if (cancel) cancel.addEventListener('click', () => { ui.teaEdit = null; renderView(); });
  v.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => { ui.teaEdit = b.dataset.edit; renderView(); window.scrollTo(0, 0); }));
  v.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    const t = DB.teachers.find((x) => x.id === b.dataset.del);
    if (confirm(t.name + ' মুছে ফেলবেন?')) {
      DB.teachers = DB.teachers.filter((x) => x.id !== t.id);
      saveDB(); renderView(); toast('মুছে ফেলা হয়েছে');
    }
  }));
}

/* ---------- হাজিরা ---------- */
function attendanceSummary(studentId) {
  let present = 0, total = 0;
  Object.values(DB.attendance).forEach((rec) => {
    if (rec[studentId]) { total++; if (rec[studentId] === 'P') present++; }
  });
  return { present, absent: total - present, total, percent: total ? Math.round((present / total) * 100) : null };
}
function viewAttendance(v) {
  const cls = ui.attCls || 'CADET-1';
  const date = ui.attDate || todayStr();
  const students = studentsOf(cls);
  const key = date + '|' + cls;
  const rec = DB.attendance[key] || {};
  const marked = students.filter((s) => rec[s.id]).length;
  const present = students.filter((s) => rec[s.id] === 'P').length;
  v.innerHTML = pageHead('হাজিরা', 'নামে চাপ দিলেই উপস্থিত/অনুপস্থিত বসবে') +
    '<div class="card"><div class="row">' +
    '<div><label class="f">শ্রেণি</label><select id="attCls">' + classOptions(cls) + '</select></div>' +
    '<div><label class="f">তারিখ</label><input type="date" id="attDate" value="' + date + '"></div></div>' +
    '<p id="attCounts" style="margin:12px 0 0">উপস্থিত <strong>' + bn(present) + '</strong> • অনুপস্থিত <strong>' + bn(marked - present) +
    '</strong> • বাকি <strong>' + bn(students.length - marked) + '</strong> জন</p>' +
    '<div class="actions"><button class="btn btn-secondary btn-small" id="attAllP" type="button">সবাই উপস্থিত</button>' +
    '<button class="btn btn-small" id="attSave" type="button">হাজিরা সেভ করুন</button></div>' +
    (students.length ? students.map((s) =>
      '<div class="att-row"><div><div class="main" style="font-weight:700">রোল ' + bn(s.roll) + ' — ' + esc(s.name) + '</div></div>' +
      '<div class="att-btns">' +
      '<button type="button" class="att-btn present' + (rec[s.id] === 'P' ? ' on' : '') + '" data-att="' + s.id + '|P">উপস্থিত</button>' +
      '<button type="button" class="att-btn absent' + (rec[s.id] === 'A' ? ' on' : '') + '" data-att="' + s.id + '|A">অনুপস্থিত</button>' +
      '</div></div>').join('')
      : '<div class="empty">এই শ্রেণিতে শিক্ষার্থী নেই</div>') +
    '</div>' +
    '<div class="card"><h2>' + cls + ' — হাজিরার সারসংক্ষেপ</h2><div class="table-wrap"><table>' +
    '<tr><th>রোল</th><th>নাম</th><th class="num">উপস্থিত</th><th class="num">অনুপস্থিত</th><th class="num">হার</th></tr>' +
    students.map((s) => {
      const a = attendanceSummary(s.id);
      return '<tr><td>' + bn(s.roll) + '</td><td>' + esc(s.name) + '</td><td class="num">' + bn(a.present) +
        '</td><td class="num">' + bn(a.absent) + '</td><td class="num">' + (a.percent === null ? '—' : bn(a.percent) + '%') + '</td></tr>';
    }).join('') + '</table></div></div>';
  document.getElementById('attCls').addEventListener('change', (e) => { ui.attCls = e.target.value; renderView(); });
  document.getElementById('attDate').addEventListener('change', (e) => { ui.attDate = e.target.value; renderView(); });
  const refreshAttCounts = () => {
    const r = DB.attendance[key] || {};
    const mk = students.filter((s) => r[s.id]).length;
    const pr = students.filter((s) => r[s.id] === 'P').length;
    const el = document.getElementById('attCounts');
    if (el) el.innerHTML = 'উপস্থিত <strong>' + bn(pr) + '</strong> • অনুপস্থিত <strong>' + bn(mk - pr) +
      '</strong> • বাকি <strong>' + bn(students.length - mk) + '</strong> জন';
  };
  v.querySelectorAll('[data-att]').forEach((b) => b.addEventListener('click', () => {
    const [sid, val] = b.dataset.att.split('|');
    if (!DB.attendance[key]) DB.attendance[key] = {};
    const next = DB.attendance[key][sid] === val ? null : val;
    if (next) DB.attendance[key][sid] = next; else delete DB.attendance[key][sid];
    b.parentElement.querySelectorAll('.att-btn').forEach((x) => {
      x.classList.toggle('on', x.dataset.att === sid + '|' + next);
    });
    refreshAttCounts();
    saveDB();
  }));
  document.getElementById('attAllP').addEventListener('click', () => {
    if (!DB.attendance[key]) DB.attendance[key] = {};
    students.forEach((s) => { DB.attendance[key][s.id] = 'P'; });
    v.querySelectorAll('.att-btn').forEach((x) => x.classList.toggle('on', x.classList.contains('present')));
    refreshAttCounts();
    saveDB();
  });
  document.getElementById('attSave').addEventListener('click', () => { saveDB(); toast('হাজিরা সেভ হয়েছে ✓'); });
}
function viewMyAttendance(v) {
  const st = studentById(session.studentId);
  if (!st) { v.innerHTML = '<div class="card empty">তথ্য পাওয়া যায়নি</div>'; return; }
  const a = attendanceSummary(st.id);
  const days = Object.keys(DB.attendance)
    .filter((k) => DB.attendance[k][st.id])
    .sort().reverse().slice(0, 30);
  v.innerHTML = pageHead('হাজিরা', st.name + ' • ' + st.cls + ' • রোল ' + bn(st.roll)) +
    '<div class="grid grid-3">' +
    '<div class="card stat"><div class="num">' + bn(a.present) + '</div><div class="lbl">উপস্থিত দিন</div></div>' +
    '<div class="card stat"><div class="num">' + bn(a.absent) + '</div><div class="lbl">অনুপস্থিত দিন</div></div>' +
    '<div class="card stat"><div class="num">' + (a.percent === null ? '—' : bn(a.percent) + '%') + '</div><div class="lbl">উপস্থিতির হার</div></div></div>' +
    '<div class="card"><h2>সাম্প্রতিক দিন</h2>' +
    (days.length ? days.map((k) => {
      const date = k.split('|')[0];
      const val = DB.attendance[k][st.id];
      return '<div class="list-item"><div class="main">' + fmtDate(date) + '</div>' +
        '<span class="badge ' + (val === 'P' ? 'on' : 'off') + '">' + (val === 'P' ? 'উপস্থিত' : 'অনুপস্থিত') + '</span></div>';
    }).join('') : '<div class="empty">এখনো হাজিরা নেওয়া হয়নি</div>') + '</div>';
}

/* ---------- ডায়েরি ---------- */
function diaryItemHTML(d) {
  return '<div class="list-item"><div><div class="main">' + esc(d.subject) + ' <span class="badge">' + d.cls + '</span></div>' +
    '<div class="sub">' + fmtDate(d.date) +
    (d.classwork ? '<br>ক্লাসের পড়া: ' + esc(d.classwork) : '') +
    (d.homework ? '<br>বাড়ির কাজ: ' + esc(d.homework) : '') + '</div></div></div>';
}
function viewDiary(v) {
  const isGuardian = session.role === 'guardian';
  const myCls = isGuardian ? (studentById(session.studentId) || {}).cls : null;
  const cls = isGuardian ? myCls : (ui.diaryCls || 'ALL');
  const list = DB.diary.filter((d) => cls === 'ALL' || d.cls === cls)
    .sort((a, b) => b.date.localeCompare(a.date));
  let form = '';
  if (!isGuardian) {
    const fCls = ui.diaryFormCls || 'CADET-1';
    form = '<div class="card"><h2>নতুন ডায়েরি লিখুন</h2>' +
      '<div class="row"><div><label class="f">তারিখ</label><input type="date" id="diDate" value="' + todayStr() + '"></div>' +
      '<div><label class="f">শ্রেণি</label><select id="diCls">' + classOptions(fCls) + '</select></div>' +
      '<div><label class="f">বিষয়</label><select id="diSubject">' +
      DB.subjects[fCls].map((s) => '<option>' + esc(s.name) + '</option>').join('') + '</select></div></div>' +
      '<label class="f">ক্লাসের পড়া</label><textarea id="diClasswork" placeholder="আজ ক্লাসে যা পড়ানো হলো"></textarea>' +
      '<label class="f">বাড়ির কাজ</label><textarea id="diHomework" placeholder="বাড়ির কাজ লিখুন"></textarea>' +
      '<div class="actions"><button class="btn" id="diSave" type="button">ডায়েরি সেভ করুন</button></div></div>';
  }
  v.innerHTML = pageHead('ক্লাস ডায়েরি / বাড়ির কাজ', isGuardian ? 'আপনার সন্তানের শ্রেণির ডায়েরি' : '') + form +
    '<div class="card"><h2>ডায়েরি তালিকা</h2>' +
    (!isGuardian ? '<label class="f">শ্রেণি দেখুন</label><select id="diFilter">' +
      '<option value="ALL"' + (cls === 'ALL' ? ' selected' : '') + '>সব শ্রেণি</option>' + classOptions(cls) + '</select>' : '') +
    (list.length ? list.map((d) =>
      '<div class="list-item"><div><div class="main">' + esc(d.subject) + ' <span class="badge">' + d.cls + '</span></div>' +
      '<div class="sub">' + fmtDate(d.date) +
      (d.classwork ? '<br>ক্লাসের পড়া: ' + esc(d.classwork) : '') +
      (d.homework ? '<br>বাড়ির কাজ: ' + esc(d.homework) : '') + '</div></div>' +
      (!isGuardian ? '<button class="btn btn-danger btn-small" data-del="' + d.id + '" type="button">মুছুন</button>' : '') +
      '</div>').join('')
      : '<div class="empty">ডায়েরি নেই</div>') + '</div>';
  if (!isGuardian) {
    document.getElementById('diCls').addEventListener('change', (e) => { ui.diaryFormCls = e.target.value; renderView(); });
    document.getElementById('diFilter').addEventListener('change', (e) => { ui.diaryCls = e.target.value; renderView(); });
    document.getElementById('diSave').addEventListener('click', () => {
      const classwork = document.getElementById('diClasswork').value.trim();
      const homework = document.getElementById('diHomework').value.trim();
      if (!classwork && !homework) return toast('ক্লাসের পড়া বা বাড়ির কাজ লিখুন');
      DB.diary.push({
        id: uid(), date: document.getElementById('diDate').value || todayStr(),
        cls: document.getElementById('diCls').value,
        subject: document.getElementById('diSubject').value, classwork, homework
      });
      saveDB(); renderView(); toast('ডায়েরি সেভ হয়েছে ✓');
    });
    v.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      DB.diary = DB.diary.filter((d) => d.id !== b.dataset.del);
      saveDB(); renderView();
    }));
  }
}

/* ---------- নোটিশ ---------- */
function viewNotices(v) {
  const list = DB.notices.slice().sort((a, b) => b.date.localeCompare(a.date));
  let form = '';
  if (session.role === 'admin') {
    form = '<div class="card"><h2>নতুন নোটিশ</h2>' +
      '<label class="f">শিরোনাম</label><input type="text" id="noTitle" placeholder="যেমন: ছুটির নোটিশ">' +
      '<label class="f">বিস্তারিত</label><textarea id="noBody"></textarea>' +
      '<div class="actions"><button class="btn" id="noSave" type="button">নোটিশ দিন</button></div></div>';
  }
  v.innerHTML = pageHead('নোটিশ', '') + form +
    '<div class="card"><h2>সব নোটিশ</h2>' +
    (list.length ? list.map((n) =>
      '<div class="list-item"><div><div class="main">' + esc(n.title) + '</div>' +
      '<div class="sub">' + fmtDate(n.date) + '<br>' + esc(n.body) + '</div></div>' +
      (session.role === 'admin' ? '<button class="btn btn-danger btn-small" data-del="' + n.id + '" type="button">মুছুন</button>' : '') +
      '</div>').join('')
      : '<div class="empty">কোনো নোটিশ নেই</div>') + '</div>';
  if (session.role === 'admin') {
    document.getElementById('noSave').addEventListener('click', () => {
      const title = document.getElementById('noTitle').value.trim();
      const body = document.getElementById('noBody').value.trim();
      if (!title) return toast('নোটিশের শিরোনাম দিন');
      DB.notices.push({ id: uid(), date: todayStr(), title, body });
      saveDB(); renderView(); toast('নোটিশ দেওয়া হয়েছে ✓');
    });
    v.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      DB.notices = DB.notices.filter((n) => n.id !== b.dataset.del);
      saveDB(); renderView();
    }));
  }
}

/* ---------- রুটিন ---------- */
function routineTableHTML(cls, editable) {
  const subs = DB.subjects[cls].map((s) => s.name);
  let html = '<div class="table-wrap"><table><tr><th>বার</th>' +
    PERIODS.map((p) => '<th class="num">' + bn(p) + 'ম পিরিয়ড</th>').join('') + '</tr>';
  DAYS.forEach((day) => {
    html += '<tr><td style="font-weight:700;white-space:nowrap">' + day + '</td>';
    PERIODS.forEach((p) => {
      const val = (DB.routine[cls] && DB.routine[cls][day] && DB.routine[cls][day][p]) || '';
      if (editable) {
        html += '<td><select class="routine-input" data-day="' + day + '" data-period="' + p + '">' +
          '<option value="">—</option>' +
          subs.map((s) => '<option' + (s === val ? ' selected' : '') + '>' + esc(s) + '</option>').join('') +
          '</select></td>';
      } else {
        html += '<td>' + esc(val || '—') + '</td>';
      }
    });
    html += '</tr>';
  });
  return html + '</table></div>';
}
function viewRoutine(v) {
  const isGuardian = session.role === 'guardian';
  const cls = isGuardian ? ((studentById(session.studentId) || {}).cls || 'CADET-1') : (ui.routineCls || 'CADET-1');
  const editable = session.role === 'admin';
  v.innerHTML = pageHead('ক্লাস রুটিন', editable ? 'বিষয় বদলে সেভ করুন' : cls + ' শ্রেণির সাপ্তাহিক রুটিন') +
    '<div class="card">' +
    (!isGuardian ? '<label class="f">শ্রেণি</label><select id="roCls">' + classOptions(cls) + '</select><div style="height:12px"></div>' : '') +
    routineTableHTML(cls, editable) +
    '<div class="actions">' +
    (editable ? '<button class="btn" id="roSave" type="button">রুটিন সেভ করুন</button>' : '') +
    '<button class="btn btn-secondary" id="roPrint" type="button">রুটিন প্রিন্ট করুন</button></div></div>';
  if (!isGuardian) document.getElementById('roCls').addEventListener('change', (e) => { ui.routineCls = e.target.value; renderView(); });
  if (editable) document.getElementById('roSave').addEventListener('click', () => {
    if (!DB.routine[cls]) DB.routine[cls] = {};
    v.querySelectorAll('.routine-input').forEach((sel) => {
      if (!DB.routine[cls][sel.dataset.day]) DB.routine[cls][sel.dataset.day] = {};
      DB.routine[cls][sel.dataset.day][sel.dataset.period] = sel.value;
    });
    saveDB(); toast('রুটিন সেভ হয়েছে ✓');
  });
  document.getElementById('roPrint').addEventListener('click', () => {
    printHTML('<div class="sheet">' + sheetHead(cls + ' শ্রেণির ক্লাস রুটিন') +
      routineTableHTML(cls, false).replace(/class="table-wrap"/, '') + '</div>');
  });
}

/* ---------- নম্বর এন্ট্রি ---------- */
function marksStore(examId, cls) {
  if (!DB.marks[examId]) DB.marks[examId] = {};
  if (!DB.marks[examId][cls]) DB.marks[examId][cls] = {};
  return DB.marks[examId][cls];
}
function viewMarks(v) {
  const examId = ui.markExam || (DB.exams[0] && DB.exams[0].id);
  const cls = ui.markCls || 'CADET-1';
  const subjects = DB.subjects[cls];
  const subject = ui.markSubject && subjects.some((s) => s.name === ui.markSubject)
    ? ui.markSubject : subjects[0].name;
  const sub = subjects.find((s) => s.name === subject);
  const students = studentsOf(cls);
  const store = (DB.marks[examId] && DB.marks[examId][cls]) || {};
  v.innerHTML = pageHead('নম্বর এন্ট্রি', 'মডেল + সেমিস্টার = মোট। পূর্ণমান: ' + bn(sub.full)) +
    '<div class="card"><div class="row">' +
    '<div><label class="f">পরীক্ষা</label><select id="mkExam">' + examOptions(examId) + '</select></div>' +
    '<div><label class="f">শ্রেণি</label><select id="mkCls">' + classOptions(cls) + '</select></div>' +
    '<div><label class="f">বিষয়</label><select id="mkSubject">' +
    subjects.map((s) => '<option' + (s.name === subject ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') +
    '</select></div></div>' +
    (session.role === 'admin'
      ? '<div class="row" style="margin-top:6px"><div><label class="f">নতুন পরীক্ষা যোগ করুন</label>' +
        '<input type="text" id="mkNewExam" placeholder="যেমন: ১ম সেমিস্টার পরীক্ষা"></div>' +
        '<div class="shrink" style="align-self:flex-end"><button class="btn btn-secondary" id="mkAddExam" type="button">যোগ করুন</button></div></div>'
      : '') +
    '</div>' +
    '<div class="card"><h2>' + cls + ' — ' + esc(subject) + ' (' + esc(examName(examId)) + ')</h2>' +
    '<div class="table-wrap"><table><tr><th>রোল</th><th>নাম</th><th class="num">মডেল</th><th class="num">সেমিস্টার</th><th class="num">মোট</th><th class="num">গ্রেড</th></tr>' +
    students.map((s) => {
      const m = (store[s.id] && store[s.id][subject]) || {};
      const has = m.model !== undefined && m.model !== '' || m.sem !== undefined && m.sem !== '';
      const total = has ? (Number(m.model) || 0) + (Number(m.sem) || 0) : null;
      const grade = total === null ? '' : gradeFromPercent(sub.full ? total / sub.full * 100 : 0).grade;
      return '<tr><td>' + bn(s.roll) + '</td><td>' + esc(s.name) + '</td>' +
        '<td class="num"><input class="mark-input" type="number" inputmode="numeric" min="0" data-sid="' + s.id + '" data-kind="model" value="' + (m.model === undefined ? '' : m.model) + '"></td>' +
        '<td class="num"><input class="mark-input" type="number" inputmode="numeric" min="0" data-sid="' + s.id + '" data-kind="sem" value="' + (m.sem === undefined ? '' : m.sem) + '"></td>' +
        '<td class="num" style="font-weight:800">' + (total === null ? '—' : bn(total)) + '</td>' +
        '<td class="num" style="font-weight:800">' + grade + '</td></tr>';
    }).join('') +
    '</table></div>' +
    '<div class="actions"><button class="btn" id="mkSave" type="button">নম্বর সেভ করুন</button>' +
    '<button class="btn btn-secondary" id="mkResult" type="button">রেজাল্ট দেখুন</button></div>' +
    '<p style="color:var(--muted);font-size:14px">খালি ঘর মানে নম্বর বসানো হয়নি। কোনো বিষয়েই নম্বর না থাকলে ওই শিক্ষার্থীর মেধা আসবে না।</p></div>';
  document.getElementById('mkExam').addEventListener('change', (e) => { ui.markExam = e.target.value; renderView(); });
  document.getElementById('mkCls').addEventListener('change', (e) => { ui.markCls = e.target.value; ui.markSubject = null; renderView(); });
  document.getElementById('mkSubject').addEventListener('change', (e) => { ui.markSubject = e.target.value; renderView(); });
  const addExam = document.getElementById('mkAddExam');
  if (addExam) addExam.addEventListener('click', () => {
    const name = document.getElementById('mkNewExam').value.trim();
    if (!name) return toast('পরীক্ষার নাম লিখুন');
    const e = { id: uid(), name };
    DB.exams.push(e); ui.markExam = e.id;
    saveDB(); renderView(); toast('পরীক্ষা যোগ হয়েছে');
  });
  document.getElementById('mkSave').addEventListener('click', () => {
    const st = marksStore(examId, cls);
    v.querySelectorAll('.mark-input').forEach((inp) => {
      const sid = inp.dataset.sid;
      if (!st[sid]) st[sid] = {};
      if (!st[sid][subject]) st[sid][subject] = { model: '', sem: '' };
      st[sid][subject][inp.dataset.kind] = inp.value === '' ? '' : Number(inp.value);
    });
    saveDB(); renderView(); toast('নম্বর সেভ হয়েছে ✓');
  });
  document.getElementById('mkResult').addEventListener('click', () => {
    ui.resExam = examId; ui.resCls = cls; go('result');
  });
}

/* ---------- রেজাল্ট / মার্কশিট ---------- */
function marksheetHTML(student, examId) {
  const subjects = DB.subjects[student.cls];
  const store = (DB.marks[examId] && DB.marks[examId][student.cls]) || {};
  const all = meritList(studentsOf(student.cls), subjects, store);
  const mine = all.find((i) => i.student.id === student.id);
  const r = mine || computeResult(subjects, store[student.id]);
  const meritText = !r.hasMarks ? 'নম্বর বসানো হয়নি' : bn(mine.merit);
  return '<div class="sheet print-page">' + sheetHead(examName(examId) + ' — মার্কশিট') +
    '<table style="margin-bottom:12px">' +
    '<tr><td style="width:28%"><strong>শিক্ষার্থীর নাম</strong></td><td>' + esc(student.name) + '</td>' +
    '<td style="width:18%"><strong>শ্রেণি</strong></td><td>' + student.cls + '</td></tr>' +
    '<tr><td><strong>রোল নম্বর</strong></td><td>' + bn(student.roll) + '</td>' +
    '<td><strong>অভিভাবক</strong></td><td>' + esc(student.guardian || '-') + '</td></tr></table>' +
    '<table><tr><th>বিষয়</th><th class="c">পূর্ণমান</th><th class="c">মডেল</th><th class="c">সেমিস্টার</th><th class="c">মোট</th><th class="c">গ্রেড</th><th class="c">পয়েন্ট</th></tr>' +
    r.rows.map((row) => '<tr><td>' + esc(row.subject) + '</td><td class="c">' + bn(row.full) + '</td>' +
      '<td class="c">' + (row.total === null ? '—' : bn(row.model)) + '</td>' +
      '<td class="c">' + (row.total === null ? '—' : bn(row.sem)) + '</td>' +
      '<td class="c"><strong>' + (row.total === null ? '—' : bn(row.total)) + '</strong></td>' +
      '<td class="c">' + (row.grade || '—') + '</td>' +
      '<td class="c">' + (row.point === null ? '—' : bn(row.point.toFixed(2))) + '</td></tr>').join('') +
    '</table>' +
    '<table style="margin-top:12px"><tr>' +
    '<td><strong>সর্বমোট নম্বর:</strong> ' + (r.hasMarks ? bn(r.total) : '—') + '</td>' +
    '<td><strong>GPA:</strong> ' + (r.gpa === null ? '—' : bn(r.gpa.toFixed(2))) + '</td>' +
    '<td><strong>মেধাক্রম:</strong> ' + meritText + '</td>' +
    '<td><strong>ফলাফল:</strong> ' + (!r.hasMarks ? '—' : r.passed ? 'উত্তীর্ণ' : 'অকৃতকার্য (' + bn(r.failedSubjects) + ' বিষয়ে)') + '</td>' +
    '</tr></table>' +
    '<div class="sign-row"><div>শ্রেণি শিক্ষকের স্বাক্ষর</div><div>প্রধান শিক্ষকের স্বাক্ষর</div></div>' +
    '<p style="text-align:center;color:#555;font-size:12px;margin-top:18px">ইস্যুর তারিখ: ' + fmtDate(todayStr()) + ' • ' + esc(DB.settings.school) + '</p>' +
    '</div>';
}
function viewResult(v) {
  const examId = ui.resExam || (DB.exams[0] && DB.exams[0].id);
  if (session.role === 'guardian') {
    const st = studentById(session.studentId);
    if (!DB.settings.resultPublished) {
      v.innerHTML = pageHead('রেজাল্ট', '') +
        '<div class="card" style="text-align:center;padding:34px 18px">' +
        '<div style="font-size:44px">🔒</div><h2>রেজাল্ট এখনো প্রকাশ হয়নি</h2>' +
        '<p style="color:var(--muted)">প্রকাশ হলে এখানেই মার্কশিট দেখতে পাবেন।</p></div>';
      return;
    }
    const subjects = DB.subjects[st.cls];
    const store = (DB.marks[examId] && DB.marks[examId][st.cls]) || {};
    const all = meritList(studentsOf(st.cls), subjects, store);
    const mine = all.find((i) => i.student.id === st.id);
    v.innerHTML = pageHead('রেজাল্ট', st.name + ' • ' + st.cls + ' • রোল ' + bn(st.roll)) +
      '<div class="card"><label class="f">পরীক্ষা</label><select id="resExam">' + examOptions(examId) + '</select>' +
      (mine && mine.hasMarks
        ? '<div class="grid grid-3" style="margin-top:14px">' +
          '<div class="stat"><div class="num">' + bn(mine.total) + '</div><div class="lbl">সর্বমোট</div></div>' +
          '<div class="stat"><div class="num">' + bn(mine.gpa.toFixed(2)) + '</div><div class="lbl">GPA</div></div>' +
          '<div class="stat"><div class="num">' + bn(mine.merit) + '</div><div class="lbl">মেধাক্রম</div></div></div>' +
          '<div class="table-wrap"><table><tr><th>বিষয়</th><th class="num">মোট</th><th class="num">গ্রেড</th></tr>' +
          mine.rows.map((r) => '<tr><td>' + esc(r.subject) + '</td><td class="num">' + (r.total === null ? '—' : bn(r.total)) +
            '</td><td class="num">' + (r.grade || '—') + '</td></tr>').join('') + '</table></div>'
        : '<div class="empty">এই পরীক্ষার নম্বর এখনো বসানো হয়নি</div>') +
      '<div class="actions"><button class="btn" id="resPrint" type="button">মার্কশিট প্রিন্ট / PDF</button></div></div>';
    document.getElementById('resExam').addEventListener('change', (e) => { ui.resExam = e.target.value; renderView(); });
    document.getElementById('resPrint').addEventListener('click', () => printHTML(marksheetHTML(st, examId)));
    return;
  }
  const cls = ui.resCls || 'CADET-1';
  const subjects = DB.subjects[cls];
  const store = (DB.marks[examId] && DB.marks[examId][cls]) || {};
  const list = meritList(studentsOf(cls), subjects, store);
  const toppers = list.filter((i) => i.hasMarks && i.merit <= 3);
  v.innerHTML = pageHead('রেজাল্ট ও মেধা তালিকা', 'পাস আগে, তারপর GPA, সমান হলে মোট নম্বর, তারপর হাতের লেখা') +
    '<div class="card"><div class="row">' +
    '<div><label class="f">পরীক্ষা</label><select id="resExam">' + examOptions(examId) + '</select></div>' +
    '<div><label class="f">শ্রেণি</label><select id="resCls">' + classOptions(cls) + '</select></div></div>' +
    '<p style="margin:12px 0 0">অভিভাবকদের জন্য রেজাল্ট: ' +
    '<span class="badge ' + (DB.settings.resultPublished ? 'on' : 'off') + '">' +
    (DB.settings.resultPublished ? 'প্রকাশিত' : 'অপ্রকাশিত') + '</span>' +
    (session.role === 'admin'
      ? ' <button class="btn btn-secondary btn-small" id="resToggle" type="button">' +
        (DB.settings.resultPublished ? 'বন্ধ করুন' : 'প্রকাশ করুন') + '</button>'
      : '') + '</p></div>' +
    '<div class="card"><h2>🏆 ' + cls + ' — প্রথম, দ্বিতীয়, তৃতীয়</h2>' +
    (toppers.length ? toppers.map((i) =>
      '<div class="list-item"><div><div class="main">মেধা ' + bn(i.merit) + ' — ' + esc(i.student.name) + '</div>' +
      '<div class="sub">রোল ' + bn(i.student.roll) + ' • মোট ' + bn(i.total) + ' • GPA ' + bn(i.gpa.toFixed(2)) + '</div></div></div>').join('')
      : '<div class="empty">নম্বর বসানো হয়নি</div>') + '</div>' +
    '<div class="card"><h2>' + cls + ' — মেধা তালিকা (' + esc(examName(examId)) + ')</h2>' +
    '<div class="table-wrap"><table><tr><th class="num">মেধা</th><th>রোল</th><th>নাম</th><th class="num">মোট</th><th class="num">GPA</th><th>ফলাফল</th><th></th></tr>' +
    list.map((i) => '<tr><td class="num" style="font-weight:800">' + (i.merit === null ? '—' : bn(i.merit)) + '</td>' +
      '<td>' + bn(i.student.roll) + '</td><td>' + esc(i.student.name) + '</td>' +
      '<td class="num">' + (i.hasMarks ? bn(i.total) : '—') + '</td>' +
      '<td class="num">' + (i.gpa === null ? '—' : bn(i.gpa.toFixed(2))) + '</td>' +
      '<td>' + (!i.hasMarks ? '<span class="badge off">নম্বর নেই</span>' : i.passed ? '<span class="badge on">উত্তীর্ণ</span>' : '<span class="badge off">অকৃতকার্য</span>') + '</td>' +
      '<td><button class="btn btn-secondary btn-small" data-sheet="' + i.student.id + '" type="button">মার্কশিট</button></td></tr>').join('') +
    '</table></div>' +
    '<div class="actions"><button class="btn" id="resPrintAll" type="button">সবার মার্কশিট প্রিন্ট</button>' +
    '<button class="btn btn-secondary" id="resPrintMerit" type="button">মেধা তালিকা প্রিন্ট</button></div></div>';
  document.getElementById('resExam').addEventListener('change', (e) => { ui.resExam = e.target.value; renderView(); });
  document.getElementById('resCls').addEventListener('change', (e) => { ui.resCls = e.target.value; renderView(); });
  const toggle = document.getElementById('resToggle');
  if (toggle) toggle.addEventListener('click', () => {
    DB.settings.resultPublished = !DB.settings.resultPublished;
    saveDB(); renderView();
    toast(DB.settings.resultPublished ? 'রেজাল্ট প্রকাশ করা হয়েছে' : 'রেজাল্ট বন্ধ করা হয়েছে');
  });
  v.querySelectorAll('[data-sheet]').forEach((b) => b.addEventListener('click', () => {
    printHTML(marksheetHTML(studentById(b.dataset.sheet), examId));
  }));
  document.getElementById('resPrintAll').addEventListener('click', () => {
    printHTML(studentsOf(cls).map((s) => marksheetHTML(s, examId)).join(''));
  });
  document.getElementById('resPrintMerit').addEventListener('click', () => {
    printHTML('<div class="sheet">' + sheetHead(cls + ' — মেধা তালিকা (' + examName(examId) + ')') +
      '<table><tr><th class="c">মেধা</th><th class="c">রোল</th><th>নাম</th><th class="c">মোট</th><th class="c">GPA</th><th class="c">ফলাফল</th></tr>' +
      list.map((i) => '<tr><td class="c">' + (i.merit === null ? '—' : bn(i.merit)) + '</td><td class="c">' + bn(i.student.roll) +
        '</td><td>' + esc(i.student.name) + '</td><td class="c">' + (i.hasMarks ? bn(i.total) : '—') +
        '</td><td class="c">' + (i.gpa === null ? '—' : bn(i.gpa.toFixed(2))) + '</td><td class="c">' +
        (!i.hasMarks ? 'নম্বর নেই' : i.passed ? 'উত্তীর্ণ' : 'অকৃতকার্য') + '</td></tr>').join('') +
      '</table><div class="sign-row"><div>শ্রেণি শিক্ষকের স্বাক্ষর</div><div>প্রধান শিক্ষকের স্বাক্ষর</div></div></div>');
  });
}

/* ---------- বোর্ড বই ---------- */
function viewBooks(v) {
  const clsNum = ui.bookCls || '১';
  const books = BOARD_BOOKS[clsNum] || [];
  v.innerHTML = pageHead('বোর্ড বই (NCTB)', 'শ্রেণি ১–৫ এর সরকারি পাঠ্যবই') +
    '<div class="chips">' + Object.keys(BOARD_BOOKS).map((c) =>
      '<button type="button" class="chip' + (c === clsNum ? ' active' : '') + '" data-book-cls="' + c + '">শ্রেণি ' + c + '</button>').join('') +
    '</div>' +
    '<div class="notice-bar">📚 বইয়ের PDF NCTB-র অফিসিয়াল সাইট থেকে ফ্রি নামানো যায়। ' +
    'বাটনে চাপ দিলে NCTB সাইট খুলবে — সেখান থেকে শ্রেণি ও বিষয় বেছে PDF নামান। ইন্টারনেট লাগবে।</div>' +
    '<div class="card"><h2>শ্রেণি ' + clsNum + ' — ' + bn(books.length) + 'টি বই</h2>' +
    books.map((b) =>
      '<div class="book-item"><div style="display:flex;gap:12px;align-items:center;min-width:0">' +
      '<div class="book-ico">📖</div><div><div style="font-weight:700">' + esc(b) + '</div>' +
      '<div style="color:var(--muted);font-size:13.5px">NCTB • শ্রেণি ' + clsNum + '</div></div></div>' +
      '<a class="btn btn-secondary btn-small" href="' + NCTB_URL + '" target="_blank" rel="noopener">NCTB সাইটে PDF</a></div>').join('') +
    '</div>' +
    '<p style="color:var(--muted);font-size:14px">শ্রেণি ৩–৫ এ ধর্মের বই নিজের ধর্ম অনুযায়ী একটি পড়তে হয়। ' +
    'PLAY ও NURSERY-র বই পরে যোগ করা যাবে।</p>';
  v.querySelectorAll('[data-book-cls]').forEach((b) => b.addEventListener('click', () => {
    ui.bookCls = b.dataset.bookCls; renderView();
  }));
}

/* ---------- প্রশ্ন তৈরি ---------- */
const Q_TYPES = { mcq: 'বহুনির্বাচনী (MCQ)', short: 'সংক্ষিপ্ত', creative: 'সৃজনশীল' };
function viewQuestions(v) {
  const fCls = ui.qCls || 'CADET-3';
  const fSubject = ui.qSubject || '';
  const subjects = DB.subjects[fCls].map((s) => s.name);
  const bank = DB.questions.filter((q) => q.cls === fCls && (!fSubject || q.subject === fSubject));
  const selected = ui.qSelected || (ui.qSelected = {});
  const selList = DB.questions.filter((q) => selected[q.id]);
  const selMarks = selList.reduce((a, q) => a + (Number(q.marks) || 0), 0);
  v.innerHTML = pageHead('প্রশ্ন তৈরি', 'বোর্ড বইয়ের অধ্যায় ধরে প্রশ্ন ব্যাংক বানান, তারপর প্রশ্নপত্র সাজান') +
    '<div class="card"><h2>নতুন প্রশ্ন যোগ করুন</h2>' +
    '<div class="row"><div><label class="f">শ্রেণি</label><select id="qCls">' + classOptions(fCls) + '</select></div>' +
    '<div><label class="f">বিষয়</label><select id="qSubject">' +
    subjects.map((s) => '<option>' + esc(s) + '</option>').join('') + '</select></div>' +
    '<div><label class="f">অধ্যায়</label><input type="text" id="qChapter" placeholder="যেমন: অধ্যায় ৩"></div></div>' +
    '<div class="row"><div><label class="f">প্রশ্নের ধরন</label><select id="qType">' +
    Object.keys(Q_TYPES).map((t) => '<option value="' + t + '">' + Q_TYPES[t] + '</option>').join('') + '</select></div>' +
    '<div><label class="f">নম্বর</label><input type="number" id="qMarks" inputmode="numeric" value="1" min="1"></div></div>' +
    '<label class="f">প্রশ্ন</label><textarea id="qText" placeholder="প্রশ্নটি লিখুন"></textarea>' +
    '<label class="f">MCQ অপশন (প্রতি লাইনে একটি, MCQ না হলে খালি রাখুন)</label>' +
    '<textarea id="qOptions" placeholder="ক) ...&#10;খ) ...&#10;গ) ...&#10;ঘ) ..."></textarea>' +
    '<label class="f">সঠিক উত্তর</label><input type="text" id="qAnswer" placeholder="উত্তর লিখুন">' +
    '<div class="actions"><button class="btn" id="qAdd" type="button">প্রশ্ন ব্যাংকে যোগ করুন</button></div></div>' +
    '<div class="card"><h2>প্রশ্ন ব্যাংক — ' + fCls + ' (' + bn(bank.length) + 'টি)</h2>' +
    '<label class="f">বিষয় দিয়ে ছাঁকুন</label><select id="qFilterSubject">' +
    '<option value="">সব বিষয়</option>' +
    subjects.map((s) => '<option' + (s === fSubject ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + '</select>' +
    (bank.length ? bank.map((q) =>
      '<div class="list-item"><div style="min-width:0">' +
      '<label class="checkline" style="padding:0"><input type="checkbox" data-qsel="' + q.id + '"' + (selected[q.id] ? ' checked' : '') + '>' +
      '<span>' + esc(q.text) + (q.sample ? ' <span class="badge demo">নমুনা</span>' : '') + '</span></label>' +
      '<div class="sub">' + esc(q.subject) + ' • ' + esc(q.chapter || '-') + ' • ' + Q_TYPES[q.type] + ' • নম্বর ' + bn(q.marks) + '</div></div>' +
      '<button class="btn btn-danger btn-small" data-qdel="' + q.id + '" type="button">মুছুন</button></div>').join('')
      : '<div class="empty">এই শ্রেণিতে প্রশ্ন নেই — উপরে থেকে যোগ করুন</div>') +
    '</div>' +
    '<div class="card"><h2>প্রশ্নপত্র বানান</h2>' +
    '<p style="margin:0 0 8px">বাছাই করা প্রশ্ন: <strong>' + bn(selList.length) + 'টি</strong> • মোট নম্বর: <strong>' + bn(selMarks) + '</strong></p>' +
    '<div class="row"><div><label class="f">পরীক্ষার নাম</label><input type="text" id="qpExam" value="' + esc(ui.qpExam || 'সেমিস্টার পরীক্ষা') + '"></div>' +
    '<div><label class="f">সময়</label><input type="text" id="qpTime" value="' + esc(ui.qpTime || '২ ঘণ্টা') + '"></div></div>' +
    '<div class="actions"><button class="btn" id="qpPrint" type="button">প্রশ্নপত্র প্রিন্ট</button>' +
    '<button class="btn btn-secondary" id="qpAnswers" type="button">উত্তরপত্র প্রিন্ট</button>' +
    '<button class="btn btn-secondary" id="qpClear" type="button">বাছাই মুছুন</button></div></div>';
  document.getElementById('qCls').addEventListener('change', (e) => { ui.qCls = e.target.value; ui.qSubject = ''; renderView(); });
  document.getElementById('qFilterSubject').addEventListener('change', (e) => { ui.qSubject = e.target.value; renderView(); });
  document.getElementById('qAdd').addEventListener('click', () => {
    const text = document.getElementById('qText').value.trim();
    if (!text) return toast('প্রশ্নটি লিখুন');
    const type = document.getElementById('qType').value;
    const options = document.getElementById('qOptions').value.split('\n').map((s) => s.trim()).filter(Boolean);
    if (type === 'mcq' && options.length < 2) return toast('MCQ-তে অন্তত ২টি অপশন দিন');
    DB.questions.push({
      id: uid(), cls: fCls, subject: document.getElementById('qSubject').value,
      chapter: document.getElementById('qChapter').value.trim(), type, text, options,
      answer: document.getElementById('qAnswer').value.trim(),
      marks: Number(document.getElementById('qMarks').value) || 1
    });
    saveDB(); renderView(); toast('প্রশ্ন যোগ হয়েছে ✓');
  });
  v.querySelectorAll('[data-qsel]').forEach((c) => c.addEventListener('change', () => {
    if (c.checked) selected[c.dataset.qsel] = true; else delete selected[c.dataset.qsel];
    renderView();
  }));
  v.querySelectorAll('[data-qdel]').forEach((b) => b.addEventListener('click', () => {
    DB.questions = DB.questions.filter((q) => q.id !== b.dataset.qdel);
    delete selected[b.dataset.qdel];
    saveDB(); renderView();
  }));
  const paperHTML = (withAnswers) => {
    const exam = document.getElementById('qpExam').value.trim() || 'পরীক্ষা';
    const time = document.getElementById('qpTime').value.trim();
    ui.qpExam = exam; ui.qpTime = time;
    const subjectLine = selList.length && selList.every((q) => q.subject === selList[0].subject)
      ? selList[0].subject : 'সাধারণ';
    return '<div class="sheet">' + sheetHead(exam + (withAnswers ? ' — উত্তরপত্র' : ' — প্রশ্নপত্র')) +
      '<div class="paper-meta"><span>শ্রেণি: ' + fCls + '</span><span>বিষয়: ' + esc(subjectLine) + '</span>' +
      '<span>পূর্ণমান: ' + bn(selMarks) + '</span><span>সময়: ' + esc(time) + '</span></div>' +
      selList.map((q, i) =>
        '<div class="q-item"><strong>' + bn(i + 1) + '.</strong> ' + esc(q.text) +
        ' <span style="float:right">[' + bn(q.marks) + ']</span>' +
        (q.type === 'mcq' && q.options.length
          ? '<div class="q-opts">' + q.options.map((o, oi) => bn(oi + 1) + ') ' + esc(o)).join('&nbsp;&nbsp;&nbsp;') + '</div>'
          : '') +
        (withAnswers ? '<div style="margin:4px 0 0 22px"><strong>উত্তর:</strong> ' + esc(q.answer || '-') + '</div>' : '') +
        '</div>').join('') +
      '</div>';
  };
  document.getElementById('qpPrint').addEventListener('click', () => {
    if (!selList.length) return toast('আগে প্রশ্ন বাছাই করুন');
    printHTML(paperHTML(false));
  });
  document.getElementById('qpAnswers').addEventListener('click', () => {
    if (!selList.length) return toast('আগে প্রশ্ন বাছাই করুন');
    printHTML(paperHTML(true));
  });
  document.getElementById('qpClear').addEventListener('click', () => { ui.qSelected = {}; renderView(); });
}

/* ---------- এডমিট কার্ড ---------- */
function studentCode(s) {
  return 'SOT-' + s.cls.replace(/[^A-Z0-9]/g, '') + '-' + String(s.roll).padStart(2, '0');
}
function viewAdmit(v) {
  const cls = ui.admitCls || 'CADET-1';
  const exam = ui.admitExam || '৩য় সেমিস্টার পরীক্ষা';
  const students = studentsOf(cls);
  v.innerHTML = pageHead('এডমিট কার্ড', 'শ্রেণির সবার কার্ড একসাথে প্রিন্ট করুন') +
    '<div class="card"><div class="row">' +
    '<div><label class="f">শ্রেণি</label><select id="adCls">' + classOptions(cls) + '</select></div>' +
    '<div><label class="f">পরীক্ষার নাম</label><input type="text" id="adExam" value="' + esc(exam) + '"></div></div>' +
    '<p style="color:var(--muted)">' + cls + ' শ্রেণিতে ' + bn(students.length) + ' জন শিক্ষার্থী। ' +
    'কার্ডে QR-এর বদলে শিক্ষার্থীর ID কোড থাকবে।</p>' +
    '<div class="actions"><button class="btn" id="adPrint" type="button">এডমিট কার্ড প্রিন্ট করুন</button></div></div>';
  document.getElementById('adCls').addEventListener('change', (e) => { ui.admitCls = e.target.value; renderView(); });
  document.getElementById('adPrint').addEventListener('click', () => {
    const examNameVal = document.getElementById('adExam').value.trim() || 'পরীক্ষা';
    ui.admitExam = examNameVal;
    if (!students.length) return toast('এই শ্রেণিতে শিক্ষার্থী নেই');
    const routineLines = DAYS.map((day) => {
      const subs = PERIODS.map((p) => (DB.routine[cls] && DB.routine[cls][day] && DB.routine[cls][day][p]) || '').filter(Boolean);
      return subs.length ? day + ': ' + subs.join(', ') : '';
    }).filter(Boolean).join('<br>');
    printHTML('<div class="admit-grid">' + students.map((s) =>
      '<div class="admit"><div class="sn">' + esc(DB.settings.school) + '</div>' +
      '<div class="sa">' + esc(DB.settings.address) + '</div>' +
      '<div class="ttl">এডমিট কার্ড — ' + esc(examNameVal) + '</div>' +
      '<table>' +
      '<tr><td style="width:38%"><strong>নাম</strong></td><td>' + esc(s.name) + '</td></tr>' +
      '<tr><td><strong>শ্রেণি</strong></td><td>' + s.cls + '</td></tr>' +
      '<tr><td><strong>রোল</strong></td><td>' + bn(s.roll) + '</td></tr>' +
      '<tr><td><strong>অভিভাবক</strong></td><td>' + esc(s.guardian || '-') + '</td></tr></table>' +
      '<div style="font-size:12px;margin-top:8px"><strong>ক্লাস রুটিন:</strong><br>' + routineLines + '</div>' +
      '<div class="id-code">' + studentCode(s) + '</div>' +
      '<div class="sign-row" style="margin-top:34px"><div>প্রধান শিক্ষকের স্বাক্ষর</div></div>' +
      '</div>').join('') + '</div>');
  });
}

/* ---------- সিট প্ল্যান ---------- */
function viewSeat(v) {
  const chosen = ui.seatClasses || (ui.seatClasses = { 'CADET-3': true, 'CADET-4': true });
  const room = ui.seatRoom || 'রুম ১';
  const cols = ui.seatCols || 4;
  const perBench = ui.seatPerBench || 2;
  const total = CLASSES.filter((c) => chosen[c]).reduce((a, c) => a + studentsOf(c).length, 0);
  v.innerHTML = pageHead('সিট প্ল্যান', 'একাধিক শ্রেণি মিশিয়ে বেঞ্চে বসান') +
    '<div class="card"><h2>কোন কোন শ্রেণি বসবে?</h2>' +
    CLASSES.map((c) =>
      '<label class="checkline"><input type="checkbox" data-seat-cls="' + c + '"' + (chosen[c] ? ' checked' : '') + '>' +
      c + ' (' + bn(studentsOf(c).length) + ' জন)</label>').join('') +
    '<div class="row"><div><label class="f">রুম</label><input type="text" id="seatRoom" value="' + esc(room) + '"></div>' +
    '<div><label class="f">কলাম (বেঞ্চের সারি)</label><input type="number" id="seatCols" inputmode="numeric" min="1" max="8" value="' + cols + '"></div>' +
    '<div><label class="f">প্রতি বেঞ্চে শিক্ষার্থী</label><input type="number" id="seatPerBench" inputmode="numeric" min="1" max="4" value="' + perBench + '"></div></div>' +
    '<p>মোট শিক্ষার্থী: <strong>' + bn(total) + ' জন</strong></p>' +
    '<div class="actions"><button class="btn" id="seatPrint" type="button">সিট প্ল্যান বানিয়ে প্রিন্ট করুন</button></div></div>';
  v.querySelectorAll('[data-seat-cls]').forEach((c) => c.addEventListener('change', () => {
    if (c.checked) chosen[c.dataset.seatCls] = true; else delete chosen[c.dataset.seatCls];
    renderView();
  }));
  document.getElementById('seatPrint').addEventListener('click', () => {
    const roomVal = document.getElementById('seatRoom').value.trim() || 'রুম';
    const colsVal = Math.max(1, Math.min(8, Number(document.getElementById('seatCols').value) || 4));
    const perVal = Math.max(1, Math.min(4, Number(document.getElementById('seatPerBench').value) || 2));
    ui.seatRoom = roomVal; ui.seatCols = colsVal; ui.seatPerBench = perVal;
    const lists = CLASSES.filter((c) => chosen[c]).map((c) => studentsOf(c));
    const mixed = mixSeatStudents(lists);
    if (!mixed.length) return toast('শ্রেণি বাছাই করুন');
    const benches = [];
    for (let i = 0; i < mixed.length; i += perVal) benches.push(mixed.slice(i, i + perVal));
    printHTML('<div class="sheet">' + sheetHead('সিট প্ল্যান — ' + roomVal) +
      '<p style="text-align:center;font-weight:700">শ্রেণি: ' + CLASSES.filter((c) => chosen[c]).join(', ') +
      ' • মোট ' + bn(mixed.length) + ' জন</p>' +
      '<div class="seat-grid" style="grid-template-columns:repeat(' + colsVal + ',1fr)">' +
      benches.map((bench, bi) =>
        '<div class="seat"><div style="font-size:12px;color:#555">বেঞ্চ ' + bn(bi + 1) + '</div>' +
        bench.map((s) => '<div class="roll">' + bn(s.roll) + '</div><div class="cls">' + s.cls + ' • ' + esc(s.name) + '</div>').join('<hr style="border:none;border-top:1px dashed #bbb">') +
        '</div>').join('') +
      '</div></div>');
  });
}

/* ---------- সেটিংস ---------- */
function viewSettings(v) {
  const subCls = ui.setSubCls || 'CADET-1';
  const subs = DB.subjects[subCls];
  v.innerHTML = pageHead('সেটিংস', '') +
    '<div class="notice-bar">ℹ️ এই সংস্করণে সব তথ্য এই ফোন/ডিভাইসেই থাকে। ' +
    'অন্য ফোনে নিতে নিচ থেকে ব্যাকআপ Export করে সেই ফোনে Import করুন। অনলাইন সিঙ্ক পরের ধাপে আসবে।</div>' +
    '<div class="card"><h2>স্কুলের তথ্য</h2>' +
    '<label class="f">স্কুলের নাম</label><input type="text" id="setSchool" value="' + esc(DB.settings.school) + '">' +
    '<label class="f">ঠিকানা</label><input type="text" id="setAddress" value="' + esc(DB.settings.address) + '">' +
    '<div class="actions"><button class="btn" id="setSaveSchool" type="button">সেভ করুন</button></div></div>' +
    '<div class="card"><h2>PIN বদলান</h2>' +
    '<div class="row"><div><label class="f">অ্যাডমিন PIN</label><input type="text" inputmode="numeric" id="setAdminPin" value="' + esc(DB.settings.adminPin) + '"></div>' +
    '<div><label class="f">শিক্ষক PIN</label><input type="text" inputmode="numeric" id="setTeacherPin" value="' + esc(DB.settings.teacherPin) + '"></div>' +
    '<div><label class="f">অভিভাবক PIN</label><input type="text" inputmode="numeric" id="setGuardianPin" value="' + esc(DB.settings.guardianPin) + '"></div></div>' +
    '<div class="actions"><button class="btn" id="setSavePins" type="button">PIN সেভ করুন</button></div></div>' +
    '<div class="card"><h2>রেজাল্ট প্রকাশ</h2>' +
    '<p>অভিভাবকদের জন্য রেজাল্ট এখন: <span class="badge ' + (DB.settings.resultPublished ? 'on' : 'off') + '">' +
    (DB.settings.resultPublished ? 'প্রকাশিত' : 'অপ্রকাশিত') + '</span></p>' +
    '<div class="actions"><button class="btn ' + (DB.settings.resultPublished ? 'btn-danger' : '') + '" id="setToggleResult" type="button">' +
    (DB.settings.resultPublished ? 'রেজাল্ট বন্ধ করুন' : 'রেজাল্ট প্রকাশ করুন') + '</button></div></div>' +
    '<div class="card"><h2>বিষয় সাজান</h2>' +
    '<label class="f">শ্রেণি</label><select id="setSubCls">' + classOptions(subCls) + '</select>' +
    '<div class="table-wrap" style="margin-top:10px"><table><tr><th>বিষয়ের নাম</th><th class="num">পূর্ণমান</th><th></th></tr>' +
    subs.map((s, i) => '<tr><td><input type="text" class="sub-name" data-i="' + i + '" value="' + esc(s.name) + '" style="min-height:46px"></td>' +
      '<td class="num"><input type="number" class="mark-input sub-full" data-i="' + i + '" inputmode="numeric" value="' + s.full + '"></td>' +
      '<td><button class="btn btn-danger btn-small" data-sub-del="' + i + '" type="button">মুছুন</button></td></tr>').join('') +
    '</table></div>' +
    '<div class="row" style="margin-top:10px"><div><label class="f">নতুন বিষয়</label><input type="text" id="setNewSub" placeholder="বিষয়ের নাম"></div>' +
    '<div><label class="f">পূর্ণমান</label><input type="number" id="setNewSubFull" inputmode="numeric" value="100"></div></div>' +
    '<div class="actions"><button class="btn" id="setSaveSubs" type="button">বিষয় সেভ করুন</button>' +
    '<button class="btn btn-secondary" id="setAddSub" type="button">বিষয় যোগ করুন</button></div>' +
    '<p style="color:var(--muted);font-size:14px">বিষয়ের নাম বদলালে আগের বসানো নম্বর ওই বিষয়ে দেখা যাবে না — সাবধানে বদলান।</p></div>' +
    '<div class="card"><h2>ব্যাকআপ (অন্য ফোনে নেওয়ার জন্য)</h2>' +
    '<div class="actions"><button class="btn" id="setExport" type="button">ব্যাকআপ Export (JSON)</button>' +
    '<label class="btn btn-secondary" style="cursor:pointer">ব্যাকআপ Import<input type="file" id="setImport" accept=".json,application/json" class="hidden"></label></div>' +
    '<p style="color:var(--muted);font-size:14px">Export করা ফাইলটি অন্য ফোনে পাঠিয়ে সেখানে Import করলে সব তথ্য চলে যাবে।</p></div>' +
    '<div class="card"><h2>ডেমো ডেটা রিসেট</h2>' +
    '<p style="color:var(--muted)">সব তথ্য মুছে আবার ডেমো ডেটা বসবে। আসল তথ্য থাকলে আগে ব্যাকআপ নিন।</p>' +
    '<div class="actions"><button class="btn btn-danger" id="setReset" type="button">ডেমো ডেটায় ফিরে যান</button></div></div>';
  document.getElementById('setSaveSchool').addEventListener('click', () => {
    DB.settings.school = document.getElementById('setSchool').value.trim() || DB.settings.school;
    DB.settings.address = document.getElementById('setAddress').value.trim();
    saveDB(); renderShell(); toast('সেভ হয়েছে ✓');
  });
  document.getElementById('setSavePins').addEventListener('click', () => {
    const a = document.getElementById('setAdminPin').value.trim();
    const t = document.getElementById('setTeacherPin').value.trim();
    const g = document.getElementById('setGuardianPin').value.trim();
    if (!a || !t || !g) return toast('সব PIN দিন');
    DB.settings.adminPin = a; DB.settings.teacherPin = t; DB.settings.guardianPin = g;
    saveDB(); toast('PIN বদলানো হয়েছে ✓');
  });
  document.getElementById('setToggleResult').addEventListener('click', () => {
    DB.settings.resultPublished = !DB.settings.resultPublished;
    saveDB(); renderView();
    toast(DB.settings.resultPublished ? 'রেজাল্ট প্রকাশ করা হয়েছে' : 'রেজাল্ট বন্ধ করা হয়েছে');
  });
  document.getElementById('setSubCls').addEventListener('change', (e) => { ui.setSubCls = e.target.value; renderView(); });
  const collectSubs = () => {
    const names = v.querySelectorAll('.sub-name');
    const fulls = v.querySelectorAll('.sub-full');
    const out = [];
    names.forEach((inp, i) => {
      const name = inp.value.trim();
      if (name) out.push({ name, full: Number(fulls[i].value) || 100 });
    });
    return out;
  };
  document.getElementById('setSaveSubs').addEventListener('click', () => {
    const out = collectSubs();
    if (!out.length) return toast('অন্তত একটি বিষয় রাখুন');
    DB.subjects[subCls] = out;
    saveDB(); renderView(); toast('বিষয় সেভ হয়েছে ✓');
  });
  document.getElementById('setAddSub').addEventListener('click', () => {
    const name = document.getElementById('setNewSub').value.trim();
    if (!name) return toast('বিষয়ের নাম লিখুন');
    DB.subjects[subCls] = collectSubs();
    DB.subjects[subCls].push({ name, full: Number(document.getElementById('setNewSubFull').value) || 100 });
    saveDB(); renderView(); toast('বিষয় যোগ হয়েছে');
  });
  v.querySelectorAll('[data-sub-del]').forEach((b) => b.addEventListener('click', () => {
    DB.subjects[subCls] = collectSubs();
    DB.subjects[subCls].splice(Number(b.dataset.subDel), 1);
    saveDB(); renderView();
  }));
  document.getElementById('setExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sotota-school-backup-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('ব্যাকআপ ডাউনলোড হয়েছে ✓');
  });
  document.getElementById('setImport').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.settings || !Array.isArray(data.students) || !data.subjects) throw new Error('bad');
        if (!confirm('ব্যাকআপের তথ্য বসালে এই ফোনের বর্তমান তথ্য বদলে যাবে। ঠিক আছে?')) return;
        DB = data;
        saveDB(); renderShell(); toast('ব্যাকআপ বসানো হয়েছে ✓');
      } catch (err) {
        toast('এই ফাইলটি সঠিক ব্যাকআপ নয়');
      }
    };
    reader.readAsText(file);
  });
  document.getElementById('setReset').addEventListener('click', () => {
    if (!confirm('সব তথ্য মুছে ডেমো ডেটা বসবে। নিশ্চিত?')) return;
    DB = seedDB();
    saveDB(); renderShell(); toast('ডেমো ডেটা বসানো হয়েছে');
  });
}

/* ---------- শুরু ---------- */
function init() {
  loadDB();
  document.getElementById('logoutBtn').addEventListener('click', logout);
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('sototaSession') || 'null'); } catch (e) {}
  if (saved && saved.role && NAV[saved.role] &&
      (saved.role !== 'guardian' || studentById(saved.studentId))) {
    session = saved;
    renderShell();
  } else {
    renderLogin();
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', init);
}
/* Node টেস্টের জন্য */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { gradeFromPercent, computeResult, meritList, mixSeatStudents, seedDB, BOARD_BOOKS, CLASSES };
}
