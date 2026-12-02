# Krasang Police Website

เว็บไซต์นี้เป็น static website

## การรันในเครื่อง

```bash
python -m http.server 8000
```

จากนั้นเปิด [http://localhost:8000/](http://localhost:8000/) 

## Backend บน Render

Repository นี้มี Express API สำหรับข่าวและข้อมูลเจ้าหน้าที่

### Render settings

- Runtime: `Node`
- Build command: `npm install`
- Start command: `npm start`
- Health check: `/api/health`

ตั้ง Environment Variables:

- `JWT_SECRET`: รหัสสุ่มยาวอย่างน้อย 32 ตัวอักษร
- `ADMIN_EMAIL`: อีเมลผู้ดูแล
- `ADMIN_PASSWORD`: รหัสผ่านผู้ดูแล
- `ALLOWED_ORIGIN`: origin ของ GitHub Pages เช่น `https://thanasit008.github.io`

Deploy แล้วตั้ง `assets/js/backend-config.js` ให้มี API URL ของ Render เช่น:

```js
window.KRASANG_BACKEND_CONFIG = {
  apiUrl: "https://krasang-police-api.onrender.com"
};
```

หาก frontend และ backend ใช้ Render service เดียวกัน ให้ `apiUrl` เป็นค่าว่าง

## หมายเหตุ

- ข้อมูล backend ปัจจุบันเก็บใน `content-data.json`
- บน Render แผนฟรีควรใช้ Persistent Disk หรือฐานข้อมูลถาวรสำหรับข้อมูลจริง
- ห้ามตั้งรหัสผ่านและ JWT secret ลงในไฟล์ frontend
- ไม่ได้เชื่อมต่อ Firebase หรือฐานข้อมูลส่วนกลาง
- ข้อมูลหน้าบ้านเก็บด้วยโครงสร้างไฟล์และ localStorage
- สามารถโฮสต์ด้วย GitHub Pages หรือ static hosting ที่รองรับไฟล์ HTML/CSS/JavaScript
