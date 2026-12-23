# Google Sheet Connect Kaise Karein? (Ek Baar — 5 Minute)

Isse aapka data **Google Sheet mein auto-sync** hoga. Phone/browser badalne par bhi data safe rahega,
aur aap Sheet kholkar saara hisab dekh bhi sakte ho.

---

## Step 1: Nayi Google Sheet banao
1. [drive.google.com](https://drive.google.com) kholo
2. **New → Google Sheets** par click karke ek nayi sheet banao
3. Naam do jaise: `Account Hisab`

## Step 2: Apps Script kholo
1. Sheet ke upar menu mein **Extensions → Apps Script** par click karo
2. Ek naya tab khulega jismein thoda sa code hoga — use **poora delete** kar do (Ctrl+A, phir Delete)

## Step 3: Code paste karo
1. `google-apps-script/Code.gs` file kholo, **poora code copy** karo
2. Apps Script tab mein **paste** karo (Ctrl+V)
3. Upar **Save 💾** icon dabao

## Step 4: Setup chalao (tabs banane ke liye)
1. Upar function wale dropdown mein **`setup`** chuno
2. **Run ▶** dabao
3. Google permission maangega — apna account chuno aur **Allow** kar do
4. Ab Sheet mein wapas jao — 4 naye tabs dikhenge: `Persons`, `Accounts`, `Payments`, `Meta` ✅

## Step 5: Web app banao (URL milega)
1. Apps Script tab mein right side **Deploy → New deployment**
2. Gear ⚙️ icon → **Web app** chuno
3. Settings ye rakho:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. **Deploy** dabao → permission maange to Allow karo
5. Jo **Web app URL** dikhega (…`/exec` par khatam hoga) — use **copy** karo

## Step 6: Software mein connect karo
1. Account Hisab Manager kholo → **Dashboard** tab
2. **☁️ Google Sheet Sync** wale dabbe mein URL **paste** karo
3. **🔗 Connect Karo** dabao
4. Bas! ✅ Ab har naya banda/account/payment auto Sheet mein sync hoga.
   Upar "Last sync: …" likha aayega to matlab sab sahi chal raha hai.

---

## ⚠️ Zaroori Baatein
- **URL kisi ke saath share mat karna** — ye aapke data ki chaabi hai. Jisko URL milega wo data dekh/sync kar sakta hai.
- Agar kabhi code badlo to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** karna padega, tabhi naya code chalega. Purana wala URL hi chalega.
- Sheet mein data **Persons / Accounts / Payments** tabs mein jaayega — aap khud Sheet kholkar dekh sakte ho.
- Sheet ko Internet Explorer jaise purane browser mein edit karne ki zaroorat nahi — data software se hi auto aayega.

## Agar Connect Fail Ho To?
1. URL sahi paste kiya? …`/exec` wala hona chahiye (**`/dev` wala nahi**).
2. Deploy mein **Who has access: Anyone** rakha tha?
3. URL ke aage peeche space to nahi? (software khud trim karta hai, phir bhi check karo)
4. **Setup wala step (Step 4) kiya tha?** Nahi kiya to pehle wo karo, phir "Abhi Sheet Par Sync Karo" dabao.
5. Internet chal raha hai? Sync ke liye internet chahiye.
6. Phir bhi na ho to browser refresh karke dobara **Connect Karo** dabao.

## Sync Kaise Kaam Karta Hai?
- Har change (banda/account/payment add-edit) ke ~2 second baad data Sheet par chala jata hai (auto-sync).
- Jab software khulta hai, Sheet ka data check hota hai — agar Sheet mein naya data hai to wo browser mein aa jata hai.
- **Dono jagah ka sabse naya (latest) data hi mana jata hai.**
- Google Sheet connected na ho to data sirf usi browser mein save hota hai.

## Manual Buttons
- **⬆️ Abhi Sheet Par Sync Karo** — isi browser ka data Sheet par bhejo
- **⬇️ Sheet Se Latest Data Lao** — Sheet wala data browser mein lao
- **Disconnect** — sirf connection hatayega, Sheet wala data Sheet mein hi safe rahega (delete nahi hoga)

## 🔐 Login ID / Password
- Website khulne par pehle login manga jata hai. Default ID: **`admin`** — Default password software owner ko chat mein diya gaya hai.
- Pehli baar login karke **Dashboard → Settings → "Login ID / Password Badlein"** se turant apna ID/password (kam se kam 8 akshar) set kar lo.
- Asli password kabhi save/sync nahi hota — sirf uska hash (unlock code) browser aur Sheet ke Meta tab mein save hota hai.
- Agar tum pehle se purana Code.gs Deploy kar chuke ho to naye login-sync ke liye naya code paste karke **Deploy → New version** karna zaroori hai, warna password sirf usi browser mein badlega jisme badla gaya.
