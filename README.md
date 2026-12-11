# Checklist ข้อกำหนดรวม — ระบบเตรียมฝึกงานและสหกิจศึกษา (ICT)

เว็บ Checklist แบบไฟล์ล้วน (HTML/CSS/JS ไม่มี dependency) สร้างจาก `SPEC_MERGED_REQUIREMENTS.md`

## ฟีเจอร์
- 34 รายการแบ่งตาม Phase 0–5 พร้อมสถานะ ✅ 🟡 🆕 🔴 และรหัสอ้างอิง (FR/BR/UC/OI/CR)
- ติ๊กเสร็จ + ช่องบันทึกต่อรายการ (เก็บใน localStorage)
- กรองตามสถานะ, ค้นหา, ซ่อนที่เสร็จแล้ว, Export/Import JSON, พิมพ์, ธีมมืด/สว่าง
- ตารางจุดขัดกับกติกาเดิม 4 ข้อ

## ใช้งานในเครื่อง
เปิด `index.html` ในเบราว์เซอร์ได้เลย

## Deploy ขึ้น Vercel
1. สร้าง repo บน GitHub แล้ว push โฟลเดอร์นี้
2. vercel.com → Add New Project → เลือก repo → Deploy (Framework: Other, ไม่ต้องตั้ง build command)

## แก้ข้อมูล
แก้รายการใน `data.js` (ITEMS / CONFLICTS) แล้วรีเฟรช
