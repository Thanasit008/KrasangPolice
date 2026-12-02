# Krasang Police Website

จากโครงงานนี้ติดตั้งแบบ static website บน Vercel

## การรันในเครื่อง

```bash
python -m http.server 8000
```

จากนั้นเปิด [http://localhost:8000/](http://localhost:8000/) 

## หมายเหตุ

- ไม่ได้เชื่อมต่อ Firebase หรือฐานข้อมูลส่วนกลาง
- ข้อมูลหน้าบ้านเก็บด้วยโครงสร้างไฟล์และ localStorage
- หากต้องการระบบล็อกอิน ผู้ดูแล หรือฟอร์มส่งข้อมูล ให้เพิ่ม Vercel API และฐานข้อมูลที่เลือกภายหลัง
