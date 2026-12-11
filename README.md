# Checklist ข้อกำหนดรวม — ระบบเตรียมฝึกงานและสหกิจศึกษา (ICT)

เว็บ Checklist แบบไฟล์ล้วน (HTML/CSS/JS ไม่มี dependency) รวมจาก `SPEC_MERGED_REQUIREMENTS.md` (spec ณัชชา) และเอกสาร requirement ของทีมรุ่นน้อง [Whyer2005/ICT_Internship_tracking_system/docs/requirements](https://github.com/Whyer2005/ICT_Internship_tracking_system/tree/main/docs/requirements) (SRS ฉบับ 0.12)

## ฟีเจอร์
- 112 รายการแบ่งตาม Phase 0–8 (ข้อ 1–34 จาก spec ณัชชา · ข้อ 35–112 จาก SRS รุ่นน้อง: FR, NFR, OI ที่ยังไม่ซ้ำ) พร้อมสถานะ ✅ 🟡 ⬜ 🆕 🔴 ⏸ และรหัสอ้างอิง (FR/BR/UC/OI/CR)
- ป้ายแหล่งที่มา (spec ณัชชา / SRS รุ่นน้อง / ทั้งสองแหล่ง) + ตัวกรองตามแหล่ง
- ติ๊กเสร็จ + ช่องบันทึกต่อรายการ (เก็บใน localStorage)
- กรองตามสถานะ, ค้นหา, ซ่อนที่เสร็จแล้ว, Export/Import JSON, พิมพ์, ธีมมืด/สว่าง
- ตารางจุดขัดระหว่างสองแหล่ง 6 ข้อ

## ใช้งานในเครื่อง
เปิด `index.html` ในเบราว์เซอร์ได้เลย

## Deploy ขึ้น Vercel
1. สร้าง repo บน GitHub แล้ว push โฟลเดอร์นี้
2. vercel.com → Add New Project → เลือก repo → Deploy (Framework: Other, ไม่ต้องตั้ง build command)

## แก้ข้อมูล
แก้รายการใน `data.js` (ITEMS / CONFLICTS) แล้วรีเฟรช
