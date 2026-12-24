# Sotota Pre-Cadet School — স্কুল অ্যাপ (অনলাইন সংস্করণ)

Free app, subscription nai. Fee hisab nai — user bolechen bad dite, tai app-e fee-r kono option nai.
Data ekhon **Firebase (Firestore)**-e thake — teacher hajira dile guardian-er phone-e sathe sathe dekhabe.
Firebase Spark free plan: card lage na, dine 50,000 read / 20,000 write free — ei school-er jonno onek besi.

## Prothombar setup (ekbar-i korte hobe)

1. **Rules publish:** Firebase console (console.firebase.google.com) > project `sotota-school-app` >
   Firestore Database > **Rules** tab-e ei folder-er `firestore.rules` file-er puro lekha bosiye **Publish** chap din.
   Rules publish na korle app-e data pora/lekha hobe na.
2. **Admin account:** app khulle prothombar "প্রথমবার অ্যাডমিন অ্যাকাউন্ট খুলুন" asbe.
   Admin (prodhan shikkhok) nijer email + kompokkhe 6 okkhorer password diye account khulben.
   **Rules publish korar porei sathe sathe ei step ta kore felun** — setup na howa porjonto
   prothom admin account khola jay.
3. Erpor admin email + password diye login korben.

## Teacher / Guardian account (admin khule diben)

- **Teacher:** Shikkhok talikay teacher add kore **code** bosan (jemon `t1`), Save korun,
  tarpor **"অ্যাকাউন্ট খুলুন"** chap diye 6 songkhar PIN din. Teacher login: code + PIN.
- **Guardian:** Shikkharthi talikay **"অভিভাবক অ্যাকাউন্ট"** chap diye 6 songkhar PIN din
  (default sajano PIN `123456`, bodlano jabe). Guardian login: class + roll + PIN.
- PIN vule gele Firebase console > Authentication theke oi account muche diye app theke abar khulte hobe.
- Guardian sudhu nijer sontaner hajira, diary, notice, routine, board boi dekhbe;
  result sudhu **publish ON** holei dekhbe, onner number kokhonoi dekhte parbe na (rules diye bondho).

## Ki ki ase

- Dashboard: mot student, teacher, ajker hajira %, notice
- Student / Teacher add, edit, delete; class diye khonja; account khola
- Hajira: class + tarikh, 1-tap present/absent, student-wise summary
- Class diary / homework: teacher likhbe, guardian dekhbe
- Notice: admin/teacher dibe, sobai dekhbe
- Routine: soptaher class routine, admin bodlate parbe, print hobe
- Number entry: Model + Semester = Total, auto grade/GPA
- Result: merit list (pass age, GPA age, soman hole mot number, tarpor hater lekha),
  topper list, print-er marksheet. Result publish ON/OFF — default OFF
- Board boi: class 1–5 NCTB boi-er list; PDF NCTB-r official site (nctb.gov.bd) theke namate hobe
- Question banano: chapter dhore question bank, question bechhe question paper + answer sheet print
- Admit card: class-er sobar card print (QR-er bodle student ID code ase)
- Seat plan: ekadhik class mishiye bench sajiye print
- Settings: school-er naam/thikana, result publish, subject sajano, backup export/import, demo data

## Data kothay thake

Sob data Firebase project `sotota-school-app`-er Firestore-e thake (asia-south1).
Phone-e install korte Chrome theke **Add to Home screen / Install app** chap din.
Ekbar khulle internet charao app khulbe; notun data dekhte/sync hote internet lagbe.
Settings theke **Backup Export** kore file rekhe din majhe majhe.
Demo data auto bosbe na — Settings theke "ডেমো ডেটা যোগ করুন" chap dilei bosbe (naam-e "ডেমো" lekha).
Question bank-e demo chap dile koyekta nomuna question asbe; board boi-er chapter dhore aste aste add korte hobe.
SMS/push notification ei version-e nai.
