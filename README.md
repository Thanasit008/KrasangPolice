# เว็บไซต์สถานีตำรวจภูธรกระสัง

เว็บไซต์แบบ Static สำหรับสถานีตำรวจภูธรกระสัง

## โครงสร้างไฟล์

- ไฟล์หน้าเว็บ HTML อยู่ที่โฟลเดอร์หลัก เพื่อให้ URL และลิงก์เมนูเดิมยังใช้งานได้
- `assets/css/` เก็บไฟล์รูปแบบและการตกแต่งเว็บไซต์
- `assets/js/` เก็บ JavaScript สำหรับการทำงานของเว็บไซต์และโหลดเนื้อหาหน้าแยก
- `docs/` เก็บเอกสารและคู่มือเนื้อหาเว็บไซต์

อ่านคู่มือเนื้อหาได้ที่ [docs/krasang-police-content.md](docs/krasang-police-content.md)

ไฟล์ `styles.css`, `script.js` และ `about-section-page.js` ที่โฟลเดอร์หลักเป็นไฟล์ทางเข้าสำรอง เพื่อให้หน้า HTML เดิมเรียกใช้ไฟล์ใน `assets/` ได้ ควรเก็บไฟล์เหล่านี้ไว้เมื่อปรับโครงสร้างโปรเจกต์

## วิธีเปิดเว็บไซต์ในเครื่อง

เปิด Terminal ที่โฟลเดอร์หลักของโปรเจกต์ แล้วรันคำสั่ง:

```bash
python -m http.server 8000
```

จากนั้นเปิด [http://localhost:8000/](http://localhost:8000/) ในเบราว์เซอร์

## ตั้งค่า Backend ด้วย Firebase

เว็บใช้ Firebase Authentication และ Cloud Firestore เป็นฐานข้อมูลกลาง การตั้งค่าประกอบด้วยขั้นตอนดังนี้

1. สร้างโปรเจกต์ที่ [Firebase Console](https://console.firebase.google.com/) โดยเลือก Spark (ฟรี)
2. เปิด Authentication > Sign-in method และเปิดใช้งาน Email/Password
3. สร้างบัญชีผู้ดูแลที่ Authentication > Users โดยกำหนดอีเมลและรหัสผ่าน
4. เปิด Firestore Database แล้วสร้างฐานข้อมูลแบบ Production
5. เปิด Project settings > General > Your apps และเพิ่ม Web app
6. นำค่า Firebase configuration ไปใส่ใน `assets/js/backend-config.js`
7. Deploy ไฟล์ `firebase.rules` ไปยัง Firestore Rules
8. เปิด Firebase Console > Firestore และสร้าง Collection ชื่อ `admins` จากนั้นสร้าง Document โดยใช้ UID ของผู้ดูแลจาก Authentication เป็น Document ID

ตัวอย่าง Firestore Rules อยู่ที่ `firebase.rules`

**ข้อควรระวัง:** ค่า Firebase web configuration ใช้งานในเบราว์เซอร์ได้ ไม่ใช่รหัสลับส่วนตัว และต้องตั้ง Firestore Rules ก่อนใช้งานจริง ห้ามนำ private key หรือ service-account JSON ไปใส่ในเว็บไซต์
