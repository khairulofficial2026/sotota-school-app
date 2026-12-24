'use strict';
/* Sotota Pre-Cadet School — ফ্রি স্কুল অ্যাপ (অনলাইন সংস্করণ)
   তথ্য Firebase (Firestore)-এ থাকে — সব ফোনে একই তথ্য, লাইভ সিঙ্ক।
   অ্যাডমিন/শিক্ষক/অভিভাবক আলাদা অ্যাকাউন্টে লগইন করেন। ফি হিসাব নেই। */

/* Firebase public client config (firebase-config.json-এর একই মান) */
const FIREBASE_CONFIG = {"apiKey": "AIzaSyBXbj1vXtDaVViw_9f8FZnBW4Vdk9DgsZo", "appId": "1:824777594607:web:34e80a55e2c00129476d1a", "authDomain": "sotota-school-app.firebaseapp.com", "messagingSenderId": "824777594607", "projectId": "sotota-school-app", "storageBucket": "sotota-school-app.firebasestorage.app"};

const CLASSES = ['PLAY', 'NURSERY', 'CADET-1', 'CADET-2', 'CADET-3', 'CADET-4', 'CADET-5'];
const DAYS = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার'];
const PERIODS = [1, 2, 3, 4, 5, 6];
const NCTB_URL = 'https://nctb.gov.bd/';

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
  let total = 0, pointSum = 0, counted = 0, subjectCounted = 0, handwriting = 0, failed = 0;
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
    total += t; pointSum += g.point; counted++; if (!sub.noFail) subjectCounted++;
    if (g.grade === 'F' && !sub.noFail) failed++;
    if (isHandwriting(sub.name)) handwriting = t;
  });
  const hasMarks = subjectCounted > 0; /* শুধু উপস্থিতির নম্বর থাকলে মেধা নয় (রেজাল্ট সাইটের নিয়ম) */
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

/* ---------- অনলাইন ডেটা (Firestore) ----------
   DB হলো মেমোরিতে থাকা কপি; view গুলো আগের মতোই DB বদলে saveDB() ডাকে,
   saveDB() বদলানো ডকুমেন্টগুলোই শুধু Firestore-এ পাঠায় (diff sync)।
   অন্য ফোনের বদল onSnapshot দিয়ে এসে DB আপডেট করে। */
function emptyDB() {
  const subjects = {};
  CLASSES.forEach((c) => { subjects[c] = DEFAULT_SUBJECTS[c].map(([name, full]) => ({ name, full })); });
  return {
    settings: { school: 'Sotota Pre-Cadet School', address: 'Nolin Bazar, Gopalpur, Tangail', resultPublished: false },
    subjects, students: [], teachers: [], attendance: {}, diary: [], notices: [],
    exams: [{ id: 'exam1', name: '৩য় সেমিস্টার পরীক্ষা' }, { id: 'exam2', name: 'মডেল টেস্ট' }],
    marks: {}, meritCache: {}, questions: [], routine: {}
  };
}
let DB = emptyDB();
let fbAuth = null, fbDb = null;
let setupDone = null; /* null = এখনো জানা যায়নি */
let firstRunInProgress = false;
let unsubscribers = [];
let lastSynced = {}; /* docPath -> JSON (সার্ভারে যা আছে বলে জানি) */
let syncTimer = null, renderTimer = null;
let meritTimer = null, meritJobs = {};

function classIdOf(cls) { return String(cls || '').toLowerCase(); }
function teacherEmail(code) { return 't-' + String(code || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '') + '@sotota.school'; }
function guardianEmail(cls, roll) { return 'g-' + classIdOf(cls) + '-' + Number(roll) + '@sotota.school'; }

/* DB থেকে Firestore ডকুমেন্টের তালিকা: { path: data } */
function desiredDocs() {
  const docs = {};
  /* settings/main শুধু অ্যাডমিন লিখতে পারবেন (rules) — শিক্ষকের batch-এ রাখলে পুরো সেভ আটকে যাবে */
  if (session && session.role === 'admin') docs['settings/main'] = {
    school: DB.settings.school, address: DB.settings.address,
    resultPublished: !!DB.settings.resultPublished,
    subjects: DB.subjects, exams: DB.exams
  };
  docs['routine/main'] = { routine: DB.routine };
  DB.students.forEach((st) => { docs['students/' + st.id] = Object.assign({}, st, { classId: st.cls }); });
  DB.teachers.forEach((t) => { docs['teachers/' + t.id] = Object.assign({}, t); });
  DB.notices.forEach((n) => { docs['notices/' + n.id] = Object.assign({}, n); });
  DB.diary.forEach((d) => { docs['diary/' + d.id] = Object.assign({}, d, { classId: d.cls }); });
  DB.questions.forEach((q) => { docs['questions/' + q.id] = Object.assign({}, q, { classId: q.cls }); });
  Object.keys(DB.attendance).forEach((key) => {
    const [date, cls] = key.split('|');
    const present = {};
    Object.keys(DB.attendance[key]).forEach((sid) => { present[sid] = DB.attendance[key][sid] === 'P'; });
    docs['attendance/' + cls + '_' + date] = { classId: cls, date, present };
  });
  Object.keys(DB.marks).forEach((examId) => {
    Object.keys(DB.marks[examId] || {}).forEach((cls) => {
      Object.keys(DB.marks[examId][cls] || {}).forEach((sid) => {
        docs['marks/' + examId + '_' + sid] = {
          examId, classId: cls, studentId: sid, subjects: DB.marks[examId][cls][sid] || {}
        };
      });
    });
  });
  return docs;
}
const MANAGED_PREFIXES = ['settings/main', 'routine/main', 'students/', 'teachers/', 'notices/', 'diary/', 'questions/', 'attendance/', 'marks/'];
function isManaged(path) { return MANAGED_PREFIXES.some((p) => path === p || path.startsWith(p)); }

function saveDB() {
  if (!session || session.role === 'guardian' || !fbDb) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, 500);
}
async function syncNow() {
  if (!session || session.role === 'guardian' || !fbDb) return;
  const desired = desiredDocs();
  const writes = [], deletes = [];
  Object.keys(desired).forEach((path) => {
    const json = JSON.stringify(desired[path]);
    if (lastSynced[path] !== json) writes.push([path, desired[path], json]);
  });
  Object.keys(lastSynced).forEach((path) => {
    if (isManaged(path) && !(path in desired)) deletes.push(path);
  });
  if (!writes.length && !deletes.length) return;
  /* নম্বর বদলালে ওই পরীক্ষা+শ্রেণির মেধা আবার হিসাব করে marks ডকে বসবে,
     যাতে অভিভাবক শুধু নিজের ডক পড়েই মেধা দেখতে পান। */
  writes.forEach(([path, data]) => {
    if (path.startsWith('marks/')) meritJobs[data.examId + '|' + data.classId] = true;
  });
  try {
    const ops = writes.map(([path, data]) => ({ path, data }))
      .concat(deletes.map((path) => ({ path, del: true })));
    for (let i = 0; i < ops.length; i += 400) {
      const batch = fbDb.batch();
      ops.slice(i, i + 400).forEach((op) => {
        const ref = fbDb.doc(op.path);
        if (op.del) batch.delete(ref); else batch.set(ref, op.data, { merge: true });
      });
      await batch.commit();
    }
    writes.forEach(([path, , json]) => { lastSynced[path] = json; });
    deletes.forEach((path) => { delete lastSynced[path]; });
    if (Object.keys(meritJobs).length) {
      clearTimeout(meritTimer);
      meritTimer = setTimeout(recomputeMerits, 700);
    }
  } catch (e) {
    toast('অনলাইনে সেভ করা গেল না — ইন্টারনেট দেখে আবার চেষ্টা করুন');
  }
}
/* মেধা/GPA/মোট হিসাব করে প্রতিটি marks ডকে লিখে দেওয়া (অ্যাডমিন/শিক্ষক) */
async function recomputeMerits() {
  const jobs = Object.keys(meritJobs);
  meritJobs = {};
  if (!fbDb || !session || session.role === 'guardian') return;
  for (const job of jobs) {
    const [examId, cls] = job.split('|');
    const subjects = DB.subjects[cls] || [];
    const store = (DB.marks[examId] && DB.marks[examId][cls]) || {};
    const list = meritList(studentsOf(cls), subjects, store);
    try {
      const batch = fbDb.batch();
      let n = 0;
      list.forEach((i) => {
        if (!store[i.student.id]) return;
        batch.set(fbDb.doc('marks/' + examId + '_' + i.student.id), {
          merit: i.merit, total: i.hasMarks ? i.total : null,
          gpa: i.gpa, passed: i.hasMarks ? i.passed : null
        }, { merge: true });
        n++;
      });
      if (n) await batch.commit();
    } catch (e) { /* পরের সেভে আবার হবে */ }
  }
}

/* অন্য ফোনের বদল এলে আবার আঁকা — নিজের লেখার echo হলে DB একই থাকে,
   তাই render হয় না (হাজিরার in-place smoothness নষ্ট হয় না)।
   ফর্মে লিখতে থাকলে render পিছিয়ে যায়, লেখা হারায় না। */
function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    if (!session) return;
    const a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) { scheduleRender(); return; }
    document.getElementById('schoolName').textContent = DB.settings.school;
    document.getElementById('schoolAddr').textContent = DB.settings.address;
    renderView();
  }, 350);
}
function hasLocalChanges(prefix) {
  if (!session || session.role === 'guardian') return false;
  const desired = desiredDocs();
  return Object.keys(desired).some((path) =>
    (path === prefix || path.startsWith(prefix)) && lastSynced[path] !== JSON.stringify(desired[path]));
}
function applyCollection(name, docs) {
  if (hasLocalChanges(name + '/')) return; /* নিজের unsaved বদল আগে সেভ হোক */
  /* docs: [{id, data}] — DB-র ওই অংশ বদলে দাও, বদল থাকলে render */
  const before = JSON.stringify(name === 'marks' ? [DB.marks, DB.meritCache] : DB[name]);
  if (name === 'attendance') {
    const att = {};
    docs.forEach(({ data }) => {
      const rec = {};
      Object.keys(data.present || {}).forEach((sid) => { rec[sid] = data.present[sid] ? 'P' : 'A'; });
      att[data.date + '|' + data.classId] = rec;
    });
    DB.attendance = att;
  } else if (name === 'marks') {
    const marks = {}, cache = {};
    docs.forEach(({ data }) => {
      if (!marks[data.examId]) marks[data.examId] = {};
      if (!marks[data.examId][data.classId]) marks[data.examId][data.classId] = {};
      marks[data.examId][data.classId][data.studentId] = data.subjects || {};
      if (!cache[data.examId]) cache[data.examId] = {};
      if (!cache[data.examId][data.classId]) cache[data.examId][data.classId] = {};
      cache[data.examId][data.classId][data.studentId] = {
        merit: data.merit === undefined ? null : data.merit,
        total: data.total === undefined ? null : data.total,
        gpa: data.gpa === undefined ? null : data.gpa,
        passed: data.passed === undefined ? null : data.passed
      };
    });
    DB.marks = marks;
    DB.meritCache = cache;
  } else {
    DB[name] = docs.map(({ id, data }) => Object.assign({ id }, data));
  }
  /* lastSynced হালনাগাদ: সার্ভারের অবস্থাই এখন জানা অবস্থা */
  const desired = desiredDocs();
  Object.keys(desired).forEach((path) => {
    if (path.startsWith(name + '/')) lastSynced[path] = JSON.stringify(desired[path]);
  });
  Object.keys(lastSynced).forEach((path) => {
    if (path.startsWith(name + '/') && !(path in desired)) delete lastSynced[path];
  });
  if (JSON.stringify(name === 'marks' ? [DB.marks, DB.meritCache] : DB[name]) !== before) scheduleRender();
}
function listenQuery(name, query) {
  return new Promise((resolve) => {
    let first = true;
    const unsub = query.onSnapshot((snap) => {
      applyCollection(name, snap.docs.map((d) => ({ id: d.id, data: d.data() })));
      if (first) { first = false; resolve(); }
    }, () => { if (first) { first = false; resolve(); } });
    unsubscribers.push(unsub);
  });
}
function listenDoc(path, apply) {
  return new Promise((resolve) => {
    let first = true;
    const unsub = fbDb.doc(path).onSnapshot((snap) => {
      if (snap.exists) apply(snap.data());
      if (first) { first = false; resolve(); }
    }, () => { if (first) { first = false; resolve(); } });
    unsubscribers.push(unsub);
  });
}
async function attachListeners() {
  detachListeners();
  lastSynced = {};
  const jobs = [];
  jobs.push(listenDoc('settings/main', (data) => {
    if (hasLocalChanges('settings/main')) return;
    const before = JSON.stringify([DB.settings, DB.subjects, DB.exams]);
    DB.settings = {
      school: data.school || DB.settings.school,
      address: data.address || '',
      resultPublished: !!data.resultPublished
    };
    if (data.subjects) DB.subjects = data.subjects;
    if (data.exams && data.exams.length) DB.exams = data.exams;
    lastSynced['settings/main'] = JSON.stringify(desiredDocs()['settings/main']);
    if (JSON.stringify([DB.settings, DB.subjects, DB.exams]) !== before) {
      scheduleRender();
      /* রেজাল্ট প্রকাশ হলে অভিভাবকের marks listener আবার চেষ্টা */
      if (session && session.role === 'guardian' && DB.settings.resultPublished && !ui._marksListening) {
        ui._marksListening = true;
        listenQuery('marks', fbDb.collection('marks').where('studentId', '==', session.studentId));
      }
    }
  }));
  jobs.push(listenDoc('routine/main', (data) => {
    if (hasLocalChanges('routine/main')) return;
    const before = JSON.stringify(DB.routine);
    DB.routine = data.routine || {};
    lastSynced['routine/main'] = JSON.stringify(desiredDocs()['routine/main']);
    if (JSON.stringify(DB.routine) !== before) scheduleRender();
  }));
  jobs.push(listenQuery('notices', fbDb.collection('notices')));
  if (session.role === 'guardian') {
    jobs.push(listenDoc('students/' + session.studentId, (data) => {
      const before = JSON.stringify(DB.students);
      DB.students = [Object.assign({ id: session.studentId }, data)];
      if (JSON.stringify(DB.students) !== before) scheduleRender();
    }));
    jobs.push(listenQuery('diary', fbDb.collection('diary').where('classId', '==', session.classId)));
    jobs.push(listenQuery('attendance', fbDb.collection('attendance').where('classId', '==', session.classId)));
    if (DB.settings.resultPublished) {
      ui._marksListening = true;
      jobs.push(listenQuery('marks', fbDb.collection('marks').where('studentId', '==', session.studentId)));
    }
  } else {
    jobs.push(listenQuery('students', fbDb.collection('students')));
    jobs.push(listenQuery('teachers', fbDb.collection('teachers')));
    jobs.push(listenQuery('diary', fbDb.collection('diary')));
    jobs.push(listenQuery('questions', fbDb.collection('questions')));
    jobs.push(listenQuery('attendance', fbDb.collection('attendance')));
    jobs.push(listenQuery('marks', fbDb.collection('marks')));
  }
  await Promise.race([
    Promise.all(jobs),
    new Promise((r) => setTimeout(r, 8000))
  ]);
}
function detachListeners() {
  unsubscribers.forEach((u) => { try { u(); } catch (e) {} });
  unsubscribers = [];
  ui._marksListening = false;
}
function studentsOf(cls) {
  return DB.students.filter((s) => s.cls === cls).sort((a, b) => a.roll - b.roll);
}
function studentById(id) { return DB.students.find((s) => s.id === id); }

/* ---------- সেশন / রোল ---------- */
let session = null; /* {role, uid, name, studentId?, classId?, teacherId?} */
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

/* ---------- লগইন (Firebase Auth) ---------- */
let loginRole = 'admin';
function renderLoading(msg) {
  document.getElementById('topbar').classList.add('hidden');
  document.getElementById('mainNav').classList.add('hidden');
  document.getElementById('appFooter').classList.add('hidden');
  document.getElementById('view').innerHTML =
    '<div class="login-wrap"><div class="login-card">' +
    '<img src="logo.png" class="login-logo" alt="Sotota logo">' +
    '<h1>' + esc(DB.settings.school) + '</h1>' +
    '<p class="addr">' + esc(msg || 'লোড হচ্ছে…') + '</p></div></div>';
}
function loginShell(inner) {
  document.getElementById('topbar').classList.add('hidden');
  document.getElementById('mainNav').classList.add('hidden');
  document.getElementById('appFooter').classList.add('hidden');
  const v = document.getElementById('view');
  v.innerHTML =
    '<div class="login-wrap"><div class="login-card">' +
    '<img src="logo.png" class="login-logo" alt="Sotota logo">' +
    '<h1>' + esc(DB.settings.school) + '</h1>' +
    '<p class="addr">' + esc(DB.settings.address) + '</p>' + inner +
    '<p style="color:var(--muted);font-size:13.5px;margin:14px 0 0">অনলাইন অ্যাপ — সব ফোনে একই তথ্য দেখা যাবে। প্রথমবার খুলতে ইন্টারনেট লাগবে।</p>' +
    '</div></div>';
  return v;
}
/* প্রথমবার: অ্যাডমিন অ্যাকাউন্ট খোলা */
function renderFirstRun(errorMsg) {
  const v = loginShell(
    '<div class="demo-hint" style="margin:0 0 6px"><strong>প্রথমবার অ্যাডমিন অ্যাকাউন্ট খুলুন</strong><br>' +
    'স্কুলের অ্যাডমিন (প্রধান শিক্ষক) নিজের ইমেইল ও পাসওয়ার্ড দিয়ে অ্যাকাউন্ট খুলবেন। ' +
    'এরপর শিক্ষক ও অভিভাবকদের অ্যাকাউন্ট অ্যাডমিনই খুলে দেবেন।</div>' +
    '<label class="f">অ্যাডমিনের ইমেইল</label>' +
    '<input type="email" id="frEmail" autocomplete="email" placeholder="যেমন: headteacher@gmail.com">' +
    '<label class="f">পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)</label>' +
    '<input type="password" id="frPass" autocomplete="new-password" placeholder="পাসওয়ার্ড দিন">' +
    '<label class="f">পাসওয়ার্ড আবার দিন</label>' +
    '<input type="password" id="frPass2" autocomplete="new-password" placeholder="আবার একই পাসওয়ার্ড">' +
    (errorMsg ? '<div class="error">' + esc(errorMsg) + '</div>' : '') +
    '<div class="actions"><button class="btn btn-block" id="frBtn" type="button">অ্যাডমিন অ্যাকাউন্ট খুলুন</button></div>');
  document.getElementById('frBtn').addEventListener('click', async () => {
    const email = document.getElementById('frEmail').value.trim();
    const pass = document.getElementById('frPass').value;
    const pass2 = document.getElementById('frPass2').value;
    if (!email || pass.length < 6) return renderFirstRun('ইমেইল ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।');
    if (pass !== pass2) return renderFirstRun('দুইবারের পাসওয়ার্ড মেলেনি।');
    renderLoading('অ্যাকাউন্ট খোলা হচ্ছে…');
    firstRunInProgress = true;
    try {
      const cred = await fbAuth.createUserWithEmailAndPassword(email, pass);
      const seed = seedDB();
      const batch = fbDb.batch();
      batch.set(fbDb.doc('users/' + cred.user.uid), { role: 'admin', name: 'Admin', email });
      batch.set(fbDb.doc('settings/setup'), { done: true, createdAt: new Date().toISOString() });
      batch.set(fbDb.doc('settings/main'), {
        school: seed.settings.school, address: seed.settings.address,
        resultPublished: false, subjects: seed.subjects, exams: seed.exams
      });
      batch.set(fbDb.doc('routine/main'), { routine: seed.routine });
      await batch.commit();
      setupDone = true;
      firstRunInProgress = false;
      /* onAuthStateChanged বাকিটা সামলাবে */
    } catch (e) {
      firstRunInProgress = false;
      renderFirstRun(authErrorText(e));
    }
  });
}
function authErrorText(e) {
  const code = (e && e.code) || '';
  if (code.includes('email-already-in-use')) return 'এই ইমেইল/কোড দিয়ে অ্যাকাউন্ট আগেই খোলা আছে।';
  if (code.includes('invalid-email')) return 'ইমেইল/কোড ঠিকমতো লিখুন।';
  if (code.includes('weak-password')) return 'PIN/পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।';
  if (code.includes('network')) return 'ইন্টারনেট পাওয়া যাচ্ছে না। ইন্টারনেট চালু করে আবার চেষ্টা করুন।';
  if (code.includes('permission') || code.includes('insufficient')) return 'অনুমতি পাওয়া যায়নি — Firebase rules প্রকাশ করা হয়েছে কিনা দেখুন।';
  return 'লগইন হয়নি। তথ্য ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।';
}
function renderLogin(errorMsg) {
  if (setupDone === false) return renderFirstRun(errorMsg);
  const fields = {
    admin:
      '<label class="f">অ্যাডমিনের ইমেইল</label>' +
      '<input type="email" id="lgEmail" autocomplete="email" placeholder="ইমেইল দিন">' +
      '<label class="f">পাসওয়ার্ড</label>' +
      '<input type="password" id="lgPass" autocomplete="current-password" placeholder="পাসওয়ার্ড দিন">',
    teacher:
      '<label class="f">শিক্ষক কোড</label>' +
      '<input type="text" id="lgCode" autocomplete="off" placeholder="যেমন: t1 (অ্যাডমিন দেবেন)">' +
      '<label class="f">৬ সংখ্যার PIN</label>' +
      '<input type="password" id="lgPin" inputmode="numeric" autocomplete="off" placeholder="PIN দিন">',
    guardian:
      '<label class="f">শ্রেণি</label><select id="lgCls">' + classOptions('CADET-1') + '</select>' +
      '<label class="f">রোল নম্বর</label><input type="number" id="lgRoll" inputmode="numeric" placeholder="যেমন: 1">' +
      '<label class="f">৬ সংখ্যার PIN</label>' +
      '<input type="password" id="lgPin" inputmode="numeric" autocomplete="off" placeholder="PIN দিন (স্কুল থেকে দেওয়া)">'
  };
  const hints = {
    admin: 'প্রথমবার খোলা অ্যাডমিন ইমেইল ও পাসওয়ার্ড দিয়ে ঢুকুন।',
    teacher: 'শিক্ষক কোড ও PIN অ্যাডমিন শিক্ষক তালিকা থেকে খুলে দেবেন।',
    guardian: 'শ্রেণি, রোল ও ৬ সংখ্যার PIN দিন। PIN স্কুল থেকে দেওয়া হবে।'
  };
  const v = loginShell(
    '<div class="role-tabs">' +
    ['admin', 'teacher', 'guardian'].map((r) =>
      '<button type="button" data-role="' + r + '" class="' + (loginRole === r ? 'active' : '') + '">' + ROLE_LABEL[r] + '</button>').join('') +
    '</div>' + fields[loginRole] +
    (errorMsg ? '<div class="error">' + esc(errorMsg) + '</div>' : '') +
    '<div class="actions"><button class="btn btn-block" id="lgBtn" type="button">প্রবেশ করুন</button></div>' +
    '<div class="demo-hint">' + hints[loginRole] + '</div>');
  v.querySelectorAll('.role-tabs button').forEach((b) => {
    b.addEventListener('click', () => { loginRole = b.dataset.role; renderLogin(); });
  });
  const doLogin = async () => {
    let email, pass;
    if (loginRole === 'admin') {
      email = document.getElementById('lgEmail').value.trim();
      pass = document.getElementById('lgPass').value;
    } else if (loginRole === 'teacher') {
      email = teacherEmail(document.getElementById('lgCode').value);
      pass = document.getElementById('lgPin').value.trim();
    } else {
      const roll = document.getElementById('lgRoll').value;
      if (!roll) return renderLogin('রোল নম্বর দিন।');
      email = guardianEmail(document.getElementById('lgCls').value, roll);
      pass = document.getElementById('lgPin').value.trim();
    }
    if (!email || !pass) return renderLogin('সব তথ্য দিন।');
    renderLoading('লগইন হচ্ছে…');
    try {
      await fbAuth.signInWithEmailAndPassword(email, pass);
      /* onAuthStateChanged বাকিটা সামলাবে */
    } catch (e) {
      renderLogin(authErrorText(e));
    }
  };
  document.getElementById('lgBtn').addEventListener('click', doLogin);
  v.querySelectorAll('input').forEach((inp) =>
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); }));
}
/* অ্যাডমিন অন্যের অ্যাকাউন্ট খুললে নিজে লগআউট হয়ে যাবেন না —
   আলাদা (secondary) Firebase app দিয়ে অ্যাকাউন্ট খোলা হয়। */
async function createAccountFor(email, pin, userDoc) {
  const name = 'secondary-' + Date.now();
  const app2 = firebase.initializeApp(FIREBASE_CONFIG, name);
  try {
    const cred = await app2.auth().createUserWithEmailAndPassword(email, pin);
    await fbDb.doc('users/' + cred.user.uid).set(userDoc);
    await app2.auth().signOut();
    return cred.user.uid;
  } finally {
    try { await app2.delete(); } catch (e) {}
  }
}
async function startSession(s) {
  session = s;
  currentView = 'dashboard';
  renderLoading('তথ্য লোড হচ্ছে…');
  await attachListeners();
  renderShell();
}
async function logout() {
  detachListeners();
  session = null;
  DB = emptyDB();
  lastSynced = {};
  try { await fbAuth.signOut(); } catch (e) {}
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
    '<div class="notice-bar">ℹ️ অনলাইন অ্যাপ — তথ্য সব ফোনে একই দেখা যাবে। ' +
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
      '<div class="sub">' + s.cls + ' • রোল ' + bn(s.roll) + ' • অভিভাবক: ' + esc(s.guardian || '-') + ' • ' + bn(s.mobile || '-') +
      (s.guardianUid ? ' • <span class="badge on">অভিভাবক অ্যাকাউন্ট আছে</span>' : '') + '</div></div>' +
      '<div class="row shrink" style="flex:none">' +
      (session.role === 'admin' && !s.guardianUid
        ? '<button class="btn btn-secondary btn-small" data-gacc="' + s.id + '" type="button">অভিভাবক অ্যাকাউন্ট</button>' : '') +
      '<button class="btn btn-secondary btn-small" data-edit="' + s.id + '" type="button">বদলান</button>' +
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
  v.querySelectorAll('[data-gacc]').forEach((b) => b.addEventListener('click', async () => {
    const st = studentById(b.dataset.gacc);
    const pin = prompt(st.name + ' (' + st.cls + ', রোল ' + st.roll + ')-এর অভিভাবকের ৬ সংখ্যার PIN দিন:', '123456');
    if (pin === null) return;
    if (!/^\d{6}$/.test(pin.trim())) return toast('PIN ঠিক ৬ সংখ্যার হতে হবে');
    b.disabled = true; b.textContent = 'খোলা হচ্ছে…';
    try {
      const uid2 = await createAccountFor(guardianEmail(st.cls, st.roll), pin.trim(),
        { role: 'guardian', studentId: st.id, classId: st.cls, name: st.guardian || 'অভিভাবক' });
      st.guardianUid = uid2;
      saveDB(); renderView();
      toast('অভিভাবক অ্যাকাউন্ট খোলা হয়েছে — PIN: ' + pin.trim());
    } catch (e) { renderView(); toast(authErrorText(e)); }
  }));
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
    '<div><label class="f">মোবাইল</label><input type="tel" id="teMobile" inputmode="tel" value="' + esc(edit ? edit.mobile : '') + '"></div>' +
    '<div><label class="f">শিক্ষক কোড (লগইনের জন্য)</label><input type="text" id="teCode" value="' + esc(edit ? edit.code || '' : '') + '" placeholder="যেমন: t1"></div></div>' +
    '<div class="actions"><button class="btn" id="teSave" type="button">' + (edit ? 'সেভ করুন' : 'যোগ করুন') + '</button>' +
    (edit ? '<button class="btn btn-secondary" id="teCancel" type="button">বাতিল</button>' : '') + '</div></div>' +
    '<div class="card"><h2>তালিকা</h2>' +
    (DB.teachers.length ? DB.teachers.map((t) =>
      '<div class="list-item"><div><div class="main">' + esc(t.name) + (t.demo ? ' <span class="badge demo">ডেমো</span>' : '') + '</div>' +
      '<div class="sub">বিষয়: ' + esc(t.subject || '-') + ' • ' + bn(t.mobile || '-') +
      (t.code ? ' • কোড: ' + esc(t.code) : '') +
      (t.accountUid ? ' • <span class="badge on">অ্যাকাউন্ট আছে</span>' : '') + '</div></div>' +
      '<div class="row shrink" style="flex:none">' +
      (session.role === 'admin' && !t.accountUid
        ? '<button class="btn btn-secondary btn-small" data-tacc="' + t.id + '" type="button">অ্যাকাউন্ট খুলুন</button>' : '') +
      '<button class="btn btn-secondary btn-small" data-edit="' + t.id + '" type="button">বদলান</button>' +
      '<button class="btn btn-danger btn-small" data-del="' + t.id + '" type="button">মুছুন</button></div></div>').join('')
      : '<div class="empty">শিক্ষক নেই</div>') + '</div>';
  document.getElementById('teSave').addEventListener('click', () => {
    const name = document.getElementById('teName').value.trim();
    if (!name) return toast('শিক্ষকের নাম দিন');
    const data = { name, subject: document.getElementById('teSubject').value.trim(), mobile: document.getElementById('teMobile').value.trim(), code: document.getElementById('teCode').value.trim().toLowerCase() };
    if (edit) { Object.assign(edit, data); delete edit.demo; ui.teaEdit = null; }
    else DB.teachers.push(Object.assign({ id: uid() }, data));
    saveDB(); renderView(); toast('সেভ হয়েছে');
  });
  const cancel = document.getElementById('teCancel');
  if (cancel) cancel.addEventListener('click', () => { ui.teaEdit = null; renderView(); });
  v.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => { ui.teaEdit = b.dataset.edit; renderView(); window.scrollTo(0, 0); }));
  v.querySelectorAll('[data-tacc]').forEach((b) => b.addEventListener('click', async () => {
    const t = DB.teachers.find((x) => x.id === b.dataset.tacc);
    if (!t.code) return toast('আগে শিক্ষকের কোড বসিয়ে সেভ করুন (যেমন: t1)');
    const pin = prompt(t.name + '-এর ৬ সংখ্যার PIN দিন (কোড: ' + t.code + '):', '123456');
    if (pin === null) return;
    if (!/^\d{6}$/.test(pin.trim())) return toast('PIN ঠিক ৬ সংখ্যার হতে হবে');
    b.disabled = true; b.textContent = 'খোলা হচ্ছে…';
    try {
      const uid2 = await createAccountFor(teacherEmail(t.code), pin.trim(),
        { role: 'teacher', teacherId: t.id, name: t.name });
      t.accountUid = uid2;
      saveDB(); renderView();
      toast('শিক্ষক অ্যাকাউন্ট খোলা হয়েছে — কোড: ' + t.code + ', PIN: ' + pin.trim());
    } catch (e) { renderView(); toast(authErrorText(e)); }
  }));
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
  /* অভিভাবক অন্যের নম্বর পড়তে পারেন না — মেধা marks ডকে লেখা থাকে */
  const cached = DB.meritCache[examId] && DB.meritCache[examId][student.cls] &&
    DB.meritCache[examId][student.cls][student.id];
  const meritVal = session && session.role === 'guardian'
    ? (cached ? cached.merit : null) : (mine ? mine.merit : null);
  const meritText = !r.hasMarks ? 'নম্বর বসানো হয়নি' : (meritVal === null || meritVal === undefined ? '—' : bn(meritVal));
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
    const r0 = computeResult(subjects, store[st.id]);
    const cached = DB.meritCache[examId] && DB.meritCache[examId][st.cls] &&
      DB.meritCache[examId][st.cls][st.id];
    const mine = Object.assign({}, r0, { merit: cached ? cached.merit : null });
    v.innerHTML = pageHead('রেজাল্ট', st.name + ' • ' + st.cls + ' • রোল ' + bn(st.roll)) +
      '<div class="card"><label class="f">পরীক্ষা</label><select id="resExam">' + examOptions(examId) + '</select>' +
      (mine && mine.hasMarks
        ? '<div class="grid grid-3" style="margin-top:14px">' +
          '<div class="stat"><div class="num">' + bn(mine.total) + '</div><div class="lbl">সর্বমোট</div></div>' +
          '<div class="stat"><div class="num">' + bn(mine.gpa.toFixed(2)) + '</div><div class="lbl">GPA</div></div>' +
          '<div class="stat"><div class="num">' + (mine.merit === null || mine.merit === undefined ? '—' : bn(mine.merit)) + '</div><div class="lbl">মেধাক্রম</div></div></div>' +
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

/* ---------- শিট থেকে আসল নাম + নম্বর আনা (প্রতি শ্রেণির প্রথম ১০ জন) ---------- */
/* রেজাল্ট সাইটে ব্যবহৃত একই Published-to-web CSV লিংক */
const SHEET_CSV_URLS = {
  "PLAY": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQs8S_0kd7rYL-_vA_yCf0_Tl88x9IjtjATBpK1-WHb8hys3A4_p0BZj_7eB6e6KiTXYAd4zfanrnpZ/pub?gid=2086777979&single=true&output=csv",
  "NURSERY": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYu5wEFaXDrvsOdZTLtLap4MQ9eYi3JZNcrZP68cqCMBRW2qRMM8TkWTiCck6woohSxv-MfHiHzjdv/pub?gid=399415292&single=true&output=csv",
  "CADET-1": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTaZA9p7P4mJbQj-NLY2eefxBVAzWTh50m3mOOILgWxTO4DYstLiqqDsu4RbpsPU6RkYAcilTlEhqU3/pub?gid=1979249842&single=true&output=csv",
  "CADET-2": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTWJN1Sp7phF_v1EUyx22clg3dD9NRL74MALQiiq9lZ89P0FCE2yusVmw44KmWd5PYQ12iKz5gxpJ_w/pub?gid=537841788&single=true&output=csv",
  "CADET-3": "https://docs.google.com/spreadsheets/d/e/2PACX-1vT5m4cYtjKnRQi4Eu25ccWCxydQvBJGXZUr2cmwf27NF6YciMTo1KUUe115gxMBE825WxcuIjzpaMJe/pub?gid=522478306&single=true&output=csv",
  "CADET-4": "https://docs.google.com/spreadsheets/d/e/2PACX-1vRL4AJ1NSGGoyFyaqFgnzMg0bHNiUrc206gbt6aKgf6KkPptVEwzG7N2RSVOnJb-AVtr5hbKJVc6k27/pub?gid=1685673872&single=true&output=csv",
  "CADET-5": "https://docs.google.com/spreadsheets/d/e/2PACX-1vRiUSpxACED84yjreZ-5l_EJsfzcCeJMYu4hSYwOZD6WPhKasOGezkEH1oZTXtTZ8-XTSPJsunpQPlx/pub?gid=602281528&single=true&output=csv"
};
const SHEET_SUBJECT_LABELS = {
  'bangla': 'বাংলা', 'bangla 1st': 'বাংলা ১ম পত্র', 'bangla 2nd': 'বাংলা ২য় পত্র',
  'english': 'ইংরেজি', 'english 1st': 'ইংরেজি ১ম পত্র', 'english 2nd': 'ইংরেজি ২য় পত্র',
  'math': 'গণিত', 'বা.বি.প(bgs)': 'বাংলাদেশ ও বিশ্বপরিচয়', 'science': 'বিজ্ঞান',
  'islamiat': 'ধর্ম (ইসলাম)', 'hindu dharma 1': 'হিন্দুধর্ম', 'hindu dharma 2': 'হিন্দুধর্ম-২',
  'gk': 'সাধারণ জ্ঞান', 'word book': 'ওয়ার্ড বুক', 'arabic': 'আরবি', 'quran': 'কুরআন',
  'hater lekha': 'হাতের লেখা', 'chitro': 'চিত্র'
};
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  const s = String(text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inQuotes) {
      if (ch === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase());
  return rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, i) => { if (h) obj[h] = String(r[i] === undefined ? '' : r[i]).trim(); });
    return obj;
  });
}
function sheetNum(v) {
  if (v === undefined || v === null || String(v).trim() === '') return '';
  const n = Number(String(v).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g, ''));
  return isNaN(n) ? '' : n;
}
function sheetName(row) {
  const bnName = row['name bn'] || row['bangla name'] || row['name (bangla)'] || row['নাম'] || '';
  if (bnName) return bnName;
  const raw = row['name'] || '';
  const paren = raw.match(/\(([^)]*[\u0980-\u09FF][^)]*)\)/);
  return paren ? paren[1].trim() : raw.trim();
}
/* শিটের rows থেকে এক শ্রেণির import পরিকল্পনা: বিষয় (পূর্ণমানসহ) + প্রথম ১০ শিক্ষার্থী ও নম্বর */
function importPlanFromRows(rows, limit) {
  const lim = limit || 10;
  const clean = (rows || []).filter((r) => sheetName(r) && sheetNum(r['roll']) !== '');
  if (!clean.length) throw new Error('শিটে শিক্ষার্থী পাওয়া যায়নি');
  const keys = [];
  Object.keys(clean[0]).forEach((h) => {
    if (h.endsWith(' mt2')) {
      const key = h.slice(0, -4);
      if (key && key !== 'grand' && !keys.includes(key)) keys.push(key);
    }
  });
  if (!keys.length) throw new Error('শিটে বিষয়ের কলাম পাওয়া যায়নি');
  const subjects = keys.map((key) => {
    let full = 100;
    for (const r of clean) {
      const m = sheetNum(r[key + ' max']);
      if (m !== '' && m > 0) { full = m; break; }
    }
    return { key, name: SHEET_SUBJECT_LABELS[key] || key, full };
  });
  const hasAttendance = clean.some((r) => sheetNum(r['attendance']) !== '');
  if (hasAttendance) subjects.push({ key: 'attendance', name: 'উপস্থিতি (শিক্ষক হতে প্রাপ্ত নম্বর)', full: 100, noFail: true });
  const students = clean.slice(0, lim).map((r) => {
    const marks = {};
    subjects.forEach((sub) => {
      if (sub.key === 'attendance') {
        const v = sheetNum(r['attendance']);
        if (v !== '') marks[sub.name] = { model: '', sem: v };
        return;
      }
      const sem = sheetNum(r[sub.key]);
      const model = sheetNum(r[sub.key + ' mt2']);
      if (sem !== '' || model !== '') marks[sub.name] = { model, sem };
    });
    return {
      name: sheetName(r), roll: sheetNum(r['roll']),
      guardian: r['guardian'] || r["father's name"] || r['father name'] || r['father'] || '',
      mobile: r['mobile'] || r['phone'] || r['guardian mobile'] || '',
      marks
    };
  });
  return {
    subjects: subjects.map((s) => (s.noFail ? { name: s.name, full: s.full, noFail: true } : { name: s.name, full: s.full })),
    students
  };
}
async function importFromSheets(statusEl) {
  let exam = DB.exams.find((e) => e.id === 'exam1') || DB.exams.find((e) => /৩য়|3rd/i.test(e.name));
  if (!exam) { exam = { id: 'exam1', name: '৩য় সেমিস্টার পরীক্ষা' }; DB.exams.unshift(exam); }
  const lines = [], errors = [];
  let totalStudents = 0;
  for (const cls of CLASSES) {
    try {
      const res = await fetch(SHEET_CSV_URLS[cls], { cache: 'no-store' });
      if (!res.ok) throw new Error('শিট লোড হয়নি (' + res.status + ')');
      const plan = importPlanFromRows(parseCSV(await res.text()), 10);
      DB.subjects[cls] = plan.subjects;
      const store = marksStore(exam.id, cls);
      plan.students.forEach((imp) => {
        let st = DB.students.find((x) => x.cls === cls && Number(x.roll) === Number(imp.roll));
        if (!st) {
          st = { id: uid() + cls.replace(/[^A-Z0-9]/g, '') + imp.roll, cls, roll: imp.roll, guardian: '', mobile: '' };
          DB.students.push(st);
        }
        st.name = imp.name;
        if (imp.guardian) st.guardian = imp.guardian;
        if (imp.mobile) st.mobile = imp.mobile;
        delete st.demo;
        store[st.id] = imp.marks;
      });
      totalStudents += plan.students.length;
      lines.push(cls + ': ' + bn(plan.students.length) + ' জন');
    } catch (e) {
      errors.push(cls + ': ' + (e && e.message ? e.message : 'আনা যায়নি'));
    }
    if (statusEl) statusEl.textContent = 'আনা হচ্ছে… ' + lines.concat(errors).join(' • ');
  }
  if (totalStudents) { saveDB(); renderView(); }
  const summary = lines.length ? 'আনা হয়েছে — ' + lines.join(', ') : 'কিছুই আনা যায়নি';
  toast(errors.length ? summary + '। সমস্যা: ' + errors.join('; ') : summary + ' ✓');
  return { lines, errors, totalStudents };
}

/* ---------- সেটিংস ---------- */
function viewSettings(v) {
  const subCls = ui.setSubCls || 'CADET-1';
  const subs = DB.subjects[subCls];
  v.innerHTML = pageHead('সেটিংস', '') +
    '<div class="notice-bar">ℹ️ অনলাইন অ্যাপ — সব তথ্য Firebase-এ থাকে, সব ফোনে একই দেখা যায়। ' +
    'শিক্ষক ও অভিভাবকদের অ্যাকাউন্ট শিক্ষক/শিক্ষার্থী তালিকা থেকে খুলে দিন।</div>' +
    '<div class="card"><h2>স্কুলের তথ্য</h2>' +
    '<label class="f">স্কুলের নাম</label><input type="text" id="setSchool" value="' + esc(DB.settings.school) + '">' +
    '<label class="f">ঠিকানা</label><input type="text" id="setAddress" value="' + esc(DB.settings.address) + '">' +
    '<div class="actions"><button class="btn" id="setSaveSchool" type="button">সেভ করুন</button></div></div>' +
    '<div class="card"><h2>অ্যাকাউন্ট</h2>' +
    '<p style="margin:0">লগইন করা আছে: <strong>' + esc(session.email || session.name || 'অ্যাডমিন') + '</strong></p>' +
    '<p style="color:var(--muted);font-size:14px">শিক্ষকের অ্যাকাউন্ট: শিক্ষক তালিকায় কোড বসিয়ে "অ্যাকাউন্ট খুলুন"। ' +
    'অভিভাবকের অ্যাকাউন্ট: শিক্ষার্থী তালিকায় "অভিভাবক অ্যাকাউন্ট"। PIN ভুলে গেলে Firebase console থেকে ওই অ্যাকাউন্ট মুছে আবার খুলতে হবে।</p></div>' +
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
    '<div class="card"><h2>ব্যাকআপ</h2>' +
    '<div class="actions"><button class="btn" id="setExport" type="button">ব্যাকআপ Export (JSON)</button>' +
    '<label class="btn btn-secondary" style="cursor:pointer">ব্যাকআপ Import<input type="file" id="setImport" accept=".json,application/json" class="hidden"></label></div>' +
    '<p style="color:var(--muted);font-size:14px">Export করে ফাইলটি রেখে দিন। Import করলে অনলাইনের তথ্য ব্যাকআপের তথ্য দিয়ে বদলে যাবে — সাবধানে করুন।</p></div>' +
    '<div class="card"><h2>শিট থেকে নাম + নম্বর আনুন</h2>' +
    '<p style="color:var(--muted)">স্কুলের রেজাল্ট শিট থেকে প্রতি শ্রেণির <strong>প্রথম ১০ জন</strong> আসল শিক্ষার্থীর নাম, রোল ও ৩য় সেমিস্টারের নম্বর (মডেল + সেমিস্টার) অ্যাপে আসবে। বিষয় ও পূর্ণমানও শিট অনুযায়ী বসবে। একই শ্রেণি+রোল থাকলে নতুন না বানিয়ে আগেরটাই আপডেট হবে, অভিভাবক অ্যাকাউন্ট থাকলে তা থাকবে।</p>' +
    '<div class="actions"><button class="btn" id="setImportSheet" type="button">প্রতি শ্রেণির প্রথম ১০ জন আনুন</button></div>' +
    '<p id="sheetImportStatus" style="color:var(--muted);font-size:14px"></p></div>' +
    '<div class="card"><h2>ডেমো ডেটা</h2>' +
    '<p style="color:var(--muted)">টেস্ট করার জন্য প্রতি শ্রেণিতে ৩ জন করে ডেমো শিক্ষার্থী, শিক্ষক ও প্রশ্ন যোগ হবে (নামে "ডেমো" লেখা থাকবে)। পরে তালিকা থেকে মুছে ফেলুন।</p>' +
    '<div class="actions"><button class="btn btn-secondary" id="setDemo" type="button">ডেমো ডেটা যোগ করুন</button></div></div>';
  document.getElementById('setSaveSchool').addEventListener('click', () => {
    DB.settings.school = document.getElementById('setSchool').value.trim() || DB.settings.school;
    DB.settings.address = document.getElementById('setAddress').value.trim();
    saveDB(); renderShell(); toast('সেভ হয়েছে ✓');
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
      if (name) {
        const prev = subs.find((x) => x.name === name);
        out.push(prev && prev.noFail ? { name, full: Number(fulls[i].value) || 100, noFail: true } : { name, full: Number(fulls[i].value) || 100 });
      }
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
    const copy = Object.assign({}, DB); delete copy.meritCache;
    const blob = new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json' });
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
        if (!confirm('ব্যাকআপ বসালে অনলাইনের বর্তমান তথ্য বদলে যাবে। ঠিক আছে?')) return;
        DB = Object.assign(emptyDB(), data);
        delete DB.settings.adminPin; delete DB.settings.teacherPin; delete DB.settings.guardianPin;
        DB.meritCache = {};
        saveDB(); renderShell(); toast('ব্যাকআপ বসানো হয়েছে ✓');
      } catch (err) {
        toast('এই ফাইলটি সঠিক ব্যাকআপ নয়');
      }
    };
    reader.readAsText(file);
  });
  document.getElementById('setImportSheet').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const statusEl = document.getElementById('sheetImportStatus');
    btn.disabled = true;
    if (statusEl) statusEl.textContent = 'শিট থেকে আনা হচ্ছে…';
    try { await importFromSheets(statusEl); }
    catch (err) { toast('আনা যায়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন'); }
    btn.disabled = false;
  });
  document.getElementById('setDemo').addEventListener('click', () => {
    if (DB.students.some((x) => x.demo)) return toast('ডেমো ডেটা আগেই যোগ করা আছে');
    const seed = seedDB();
    DB.students = DB.students.concat(seed.students);
    DB.teachers = DB.teachers.concat(seed.teachers);
    DB.questions = DB.questions.concat(seed.questions);
    if (!DB.notices.length) DB.notices = seed.notices;
    saveDB(); renderView(); toast('ডেমো ডেটা যোগ হয়েছে');
  });
}

/* ---------- শুরু ---------- */
async function init() {
  document.getElementById('logoutBtn').addEventListener('click', logout);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (typeof firebase === 'undefined') {
    renderLoading('অ্যাপ লোড হয়নি — ইন্টারনেট চালু করে আবার খুলুন।');
    return;
  }
  firebase.initializeApp(FIREBASE_CONFIG);
  fbAuth = firebase.auth();
  fbDb = firebase.firestore();
  try { await fbDb.enablePersistence({ synchronizeTabs: true }); } catch (e) { /* offline cache না হলেও চলবে */ }
  renderLoading('লোড হচ্ছে…');
  try {
    const setupSnap = await fbDb.doc('settings/setup').get();
    setupDone = setupSnap.exists;
  } catch (e) {
    setupDone = true; /* rules প্রকাশ না হলে login screen দেখাবে */
  }
  fbAuth.onAuthStateChanged(async (user) => {
    if (!user) {
      if (session) { detachListeners(); session = null; }
      renderLogin();
      return;
    }
    if (session && session.uid === user.uid) return;
    renderLoading('তথ্য লোড হচ্ছে…');
    try {
      let snap = await fbDb.doc('users/' + user.uid).get();
      /* প্রথমবার অ্যাকাউন্ট খোলার সময় users ডক লেখা শেষ হওয়া পর্যন্ত অপেক্ষা */
      for (let i = 0; !snap.exists && firstRunInProgress && i < 20; i++) {
        await new Promise((r) => setTimeout(r, 400));
        snap = await fbDb.doc('users/' + user.uid).get();
      }
      if (!snap.exists) {
        await fbAuth.signOut();
        renderLogin('এই অ্যাকাউন্টের অনুমতি নেই। স্কুলের অ্যাডমিনের সঙ্গে যোগাযোগ করুন।');
        return;
      }
      const u = snap.data();
      setupDone = true;
      await startSession({
        role: u.role, uid: user.uid, email: user.email, name: u.name || '',
        studentId: u.studentId || null, classId: u.classId || null, teacherId: u.teacherId || null
      });
    } catch (e) {
      renderLogin(authErrorText(e));
    }
  });
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', init);
}
/* Node টেস্টের জন্য */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { gradeFromPercent, computeResult, meritList, mixSeatStudents, seedDB, BOARD_BOOKS, CLASSES, teacherEmail, guardianEmail, emptyDB, parseCSV, importPlanFromRows };
}
