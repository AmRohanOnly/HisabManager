# Account Hisab Manager — Listing Business

Listing business ke liye admin software: kis bande ko kaun-sa account diya/l iya,
kisko kitni payment di/mili, kitni baki hai — 15 din / monthly cycle ke hisab ke saath.

## Features
- 🔐 Login ID/Password screen — default `admin` ke saath aata hai, pehle login ke baad Settings se apna ID/password badal lo (password seedha save nahi hota, sirf hash save hota hai)
- 📊 Dashboard: Lena Baki, Dena Baki, Overdue aur agle 7 din mein due reminders
- 👥 Bande (Persons): naam, mobile, call/WhatsApp button, banda-wise hisab
- 📋 Accounts: 15 Din Cycle / Monthly / Fixed Total, next due date auto-calculate
- 💸 Payment Hisab: Mila/Diya entries (Cash/UPI/Bank), baki amount auto-update
- ☁️ Google Sheet Sync: har change auto-sync (Apps Script backend, neeche dekho)
- ⬇️ Backup download/import, Due List CSV, Print

## Chalane ke liye
`index.html` ko browser mein kholo — bas. Koi server/database install nahi karna.
Data pehle browser mein save hota hai; Google Sheet connect karne ke baad auto-sync hota hai.

## GitHub Pages par daalne ke liye (free URL)
1. GitHub par **New Repository** banao (naam jaise `account-hisab-manager`)
2. Repository **Public** rakho (Pages free mein public repo par hi milta hai)
3. Is folder ki files upload karo (`index.html` root mein hona chahiye)
4. Repo **Settings → Pages** → Branch: `main`, Folder: `/ (root)` → Save
5. URL milega: `https://YOUR-USERNAME.github.io/account-hisab-manager/`

## Google Sheet Sync connect karne ke liye
Poori guide: **[Google-Sheet-Connect-Kaise-Karein.md](Google-Sheet-Connect-Kaise-Karein.md)**
Apps Script code: [`google-apps-script/Code.gs`](google-apps-script/Code.gs)

## 🔒 Safety Note
- Is repo mein **koi data, password ya Google Sheet URL nahi hai** — aur daalna bhi mat.
- Saara hisab aapke browser + aapki Google Sheet mein rehta hai.
- Apps Script Web App URL ko secret rakhein — share karne se koi bhi aapka Sheet data dekh/sync kar sakta hai.
- Backup JSON/CSV files ko repo mein upload mat karein (`.gitignore` mein daal rakha hai).
