# Sotota Pre-Cadet School — স্কুল অ্যাপ (প্রথম সংস্করণ)

Free app, subscription nai. Fee hisab nai — user bolechen bad dite, tai app-e fee-r kono option nai.

## Kivabe khulben (test)

Computer-e folder-e giye server chalau:

```bash
cd ~/workspace/sotota-school-app
python3 -m http.server 8765
```

Tarpor browser-e kholo: `http://localhost:8765`

Phone-e install korte hole app-ta online host korte hobe (jemon GitHub Pages), tarpor Chrome theke
**Add to Home screen / Install app** chap dile phone-e app hoye jabe. Ekbar khulle internet charao khulbe (offline).

## PIN (test-er jonno, login screen-eo lekha ase)

- Admin: `1234` — sob dekhte parbe
- Teacher: `1111` — hajira, diary, number entry, question banano, boi
- Guardian: class + roll + PIN `0000` — demo student roll 1–3 diye test kora jabe

PIN Settings theke bodlano jabe.

## Ki ki ase

- Dashboard: mot student, teacher, ajker hajira %, notice
- Student / Teacher add, edit, delete; class diye khonja
- Hajira: class + tarikh, 1-tap present/absent, student-wise summary
- Class diary / homework: teacher likhbe, guardian dekhbe
- Notice: admin dibe, sobai dekhbe
- Routine: soptaher class routine, admin bodlate parbe, print hobe
- Number entry: Model + Semester = Total, auto grade/GPA
- Result: merit list (pass age, GPA age, soman hole mot number, tarpor hater lekha),
  topper list, print-er marksheet. Result publish ON/OFF — default OFF, OFF thakle guardian result dekhbe na
- Board boi: class 1–5 NCTB boi-er list; PDF NCTB-r official site (nctb.gov.bd) theke namate hobe
- Question banano: chapter dhore question bank, question bechhe question paper + answer sheet print
- Admit card: class-er sobar card print (QR-er bodle student ID code ase)
- Seat plan: ekadhik class mishiye bench sajiye print
- Settings: school-er naam/thikana, PIN, result publish, subject sajano, backup export/import

## Data kothay thake (guruttopurno)

**Ei version-e sob data ei phone/device-ei thake** (browser-er localStorage).
Onno phone-e data nite Settings theke **Backup Export** kore file-ta pathiye,
oi phone-e **Backup Import** korte hobe.

Online sync (sob phone-e ek data, guardian-ra nijer phone theke dekhbe) porer dhap-e asbe.
SMS/push notification ei version-e nai.

Demo student/teacher diye app suru hoy (naam-e "ডেমো" lekha ase) — asol student add kore demo gula muche felun.
Question bank-e sudhu koyekta nomuna question ase; board boi-er chapter dhore aste aste question add korte hobe.
