# TMS (Transport Management System) - Testing Checklist 🧪

Testing ke dauran har feature ko check karein. Jo theek chal raha ho uske aage ✅ lagayein. Agar koi error ho ya theek se kaam na kare, to uske aage ❌ lagayein aur mujhe issue ka number batayein.

---

### 1️⃣ Master Data Management (Admin Level)
*Sidebar: Company Logo pe click karein, default pin (agar set nahi) enter karein Master data access karne ke liye.*

- [ ] **1.1 Add City:** Naya city (e.g., "Lahore") add karein. Save hona chahiye.
- [ ] **1.2 Add Item:** Naya item add karein aur uski nature select karein (Weight based ya Qty based).
- [ ] **1.3 Add Party:** Nayi party (e.g., "Khaadi") add karein.
- [ ] **1.4 Add Vehicle:** Gari ka number aur driver name enter kar ke add karein.
- [ ] **1.5 Status Toggle:** Kisi purane city/item ko 'Inactive' karein. Dikhna band/red hona chahiye.

---

### 2️⃣ Rate Management
*Sidebar > Admin Rates Menu.*

- [ ] **2.1 General Rates:** Kisi makhsoos City aur Item (e.g., Lahore - Cotton) ka General Rent/Labor rate set karein.
- [ ] **2.2 Party Specific Rates:** Kisi makhsoos Party (e.g., Khaadi) ke liye usi City aur Item ka alag (discounted) Rent/Labor rate lagayein.

---

### 3️⃣ Bilty Entry (Core Feature)
*Sidebar > Bilty Entry.*

- [ ] **3.1 Rate Auto-Calculation:**
  - Party select karein aur phir wohi Item/City choose karein jiska 'Party Rate' laga tha.
  - Quantity enter karein.
  - Mashaida (Observe) karein: Kya Rent aur Labor auto fill hota hai *Party Rate* ke hisab se?
- [ ] **3.2 General Rate Fallback:**
  - Kisi aisi party ko select karein jiska apna rate *nahi* laga hua.
  - Item/City choose karein (jiska general rate maujud ho).
  - Quantity enter karein.
  - Mashaida karein: Kya ab *General Rate* apply hua?
- [ ] **3.3 Financial Calculations:**
  - Bilty Charges yahan modify karein. Advance amount daalein. Total Transport (TT) khud calc hona chahiye.
- [ ] **3.4 Submit Bilty:** Bilty save karein. Success notification aani chahiye.

---

### 4️⃣ Bilty List & Filters
*Sidebar > Bilty List.*

- [ ] **4.1 Display:** Bilty List page par sab new aur old bilties nazar aani chahiye.
- [ ] **4.2 Search:** Bilty number ya city ke hisab se search kaam karna chahiye.

---

### 5️⃣ Voucher Generation
*Sidebar > Create Voucher.*

- [ ] **5.1 Select Vehicle & Route:** Vehicle aur City (Destination) select karein. Screen mein neechay available/open Bilties nazar aayengi us city ki.
- [ ] **5.2 Add Bilties:** 2 ya 3 bilties ko voucher mein "Add" karein.
- [ ] **5.3 Total Auto-Calculation:** Check karein ke Bilty add/remove karne se Voucher ka *Page Total* aur *Grand Total* seconds mein auto-update ho raha hai?
- [ ] **5.4 Save Voucher:** Voucher submit karein. Status "OPEN" hona chahiye.

---

### 6️⃣ Voucher Detail & PDF Printing
*Sidebar > Vouchers.*

- [ ] **6.1 View List:** Vouchers list mein naya Voucher dikhna chahiye (Status badges ke sath).
- [ ] **6.2 Open Details:** "View" button dabayein. Voucher ki tafseel, selected bilties aur summary aani chahiye.
- [ ] **6.3 Auto PDF Generation (Print):**
  - "Print / Export" ka button dabayein.
  - Kuch second loading ke baad PDF file aapke system mein download honi chahiye ya browser tab mein as a standard A4 Transport receipt open honi chahiye.
  - PDF ka design industry standard hona chahiye (Company Logo, Vehicle/Driver info, Bilty Row Totals, Signatures block).

---

### 7️⃣ Cash Recovery (Ledger Tracking)
*Sidebar > Admin Cash.*

- [ ] **7.1 Missing/Pending Balance:** Apne naye banaye gaye voucher ko list mein dekhein. Voucher ka 'Grand Total' expected recovery return mein hoga aur status "DANGER" hona chahiye aagay amount red mein hoga.
- [ ] **7.2 Partial Payment:** "Update" dabayein aur kuch raqam (maslan half payment) enter karein.
- [ ] **7.3 Status Change:** Remaining balance aur Status auto "WARNING/PARTIAL" hona chahiye.

---

### 8️⃣ Backup & Restore Mechanism
*Sidebar > Admin Backup.*

- [ ] **8.1 Create Point:** Backup button pe click kar ke ek path (folder location e.g., `/Users/umarkhan/Downloads`) bhej kar dekhein. Table mein history show honi chahiye aur file real life mein create honi chahiye.

---

### 📝 Final Verdict:
Aap sab test karein. Jab app in sab baato par satisfy ho jayein: Mujhe bolna **"All fine, proceed with Phase 8!"** Taakay mein aapke client ke liye directly click-to-run Windows Installer `TMS-Setup.exe` build karna tanzeem kar saku.
