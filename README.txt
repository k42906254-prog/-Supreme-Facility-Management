ระบบบริหารอาคาร / Facility Management v5 (ครบ 5 โปรแกรม)
==================================================================
โครงสร้าง
- index.html + src/main.jsx  หน้าหลักรวมโปรแกรม / ตัวแยกทางเข้า
- src/App.jsx                ซ่อมบำรุงอาคารสุพรีม v16-12-D5-8 ต้นฉบับทั้งไฟล์ (ไม่แก้ไข)
- src/styles.css             สไตล์ซ่อมบำรุงต้นฉบับ (ไม่แก้ไข)
- public/ball-hall.html      มิเตอร์ไฟฟ้า Ball Hall 17 ธ.ค. 2026 กันเบิ้ล ต้นฉบับ Index_2
- public/meters.html         บันทึกมิเตอร์น้ำ ไฟ แก๊ส ใช้ /exec เดิม Apps-Script-Fixed35
- apps-script/Apps-Script-Fixed35-รวม2ไฟล์.txt  โค้ดหลังบ้านน้ำ ไฟ แก๊สต้นฉบับ
- public/stock.html          สต็อก/เบิกวัสดุ Indexv6 ต้นฉบับ
- public/work-orders.html    จัดเก็บข้อมูลงานซ่อมบำรุง (ใบสั่งงาน) ต้นฉบับ ใช้ /exec เดิมในไฟล์
- public/index.css           สไตล์สำหรับหน้ามิเตอร์น้ำ
- FacilityAppsScript.gs      หลังบ้าน Sheets กลาง (ใช้เฉพาะมิเตอร์น้ำ / สำรองซ่อมบำรุงแบบง่าย)

ข้อมูล Google Sheets
- ซ่อมบำรุง: ใช้ SHEET_URL /exec เดิมใน App.jsx ข้อมูลเดิมดึงมาแสดงทันที รูปเก็บ Google Drive เหมือนเดิม
- Ball Hall / สต็อก / จัดเก็บข้อมูลงานซ่อมบำรุง: ใช้ /exec เดิมในไฟล์ต้นฉบับ
- บันทึกน้ำ ไฟ แก๊ส: ใช้ /exec เดิม AKfycbxqyczf... ลงแท็บ ไฟฟ้า / แก๊ส / น้ำ ในไฟล์ บันทึกมิเตอร์ไฟฟ้าอาคารสุพรีม ไม่ต้องวางลิงก์ใหม่
- QR ซ่อมบำรุงเดิม (?system=&machine=) สแกนแล้วเข้าหน้าซ่อมบำรุงอัตโนมัติ ไม่ต้องทำ QR ใหม่

อัพ GitHub
1. สร้าง repository เช่น facility-management
2. อัพโหลดไฟล์และโฟลเดอร์ทั้งหมดในแพ็กเกจนี้ (package.json, index.html, src, public ต้องอยู่ชั้นนอกสุด)

อัพ Vercel
1. Add New > Project > Import repository จาก GitHub
2. Framework Preset: Vite (Vercel จะตรวจให้เอง) Build Command: npm run build Output: dist
3. กด Deploy ได้ลิงก์เดียว เปิดหน้าแรกเห็น 5 โปรแกรม
หมายเหตุ: แพ็กเกจนี้เป็นโปรเจกต์ Vite แล้ว ต่างจาก v1 ที่เป็น HTML ล้วน ถ้าใช้ repository เดิม ให้ลบไฟล์เก่าออกก่อนอัพชุดนี้ทับ
