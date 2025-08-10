# Pizza Paradise - เว็บไซต์ขายพิซซ่า 🍕

เว็บไซต์ขายพิซซ่าที่สร้างด้วย Node.js, Express.js และ EJS Template Engine พร้อมระบบแสดงเมนู การกรองประเภทพิซซ่า และฟอร์มติดต่อ

## 📋 รายละเอียดโปรเจกต์

### ฟีเจอร์หลัก
- **หน้าหลัก (Pizza Menu)**: แสดงเมนูพิซซ่าพร้อมระบบกรองตามประเภท
- **หน้าเกี่ยวกับเรา**: ข้อมูลร้าน ประวัติ และทีมงาน
- **หน้าติดต่อ**: ข้อมูลติดต่อและฟอร์มส่งข้อความ
- **Rive Design*espons*: รองรับการแสดงผลบนอุปกรณ์ต่างๆ
- **Interactive UI**: เอฟเฟกต์ hover, animation และ smooth scrolling

### เทคโนโลยีที่ใช้
- **Backend**: Node.js + Express.js
- **Template Engine**: EJS
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Package Manager**: npm
- **Development Tool**: nodemon

## 🚀 การติดตั้งและรัน

### ข้อกำหนดระบบ
- Node.js (เวอร์ชัน 14 ขึ้นไป)
- npm

### ขั้นตอนการติดตั้ง

1. **Clone หรือ Download โปรเจกต์**
   ```bash
   cd your-project-directory
   ```

2. **ติดตั้ง Dependencies**
   ```bash
   npm install
   ```

3. **รันโปรเจกต์ในโหมด Development**
   ```bash
   npm run dev
   ```

4. **รันโปรเจกต์ในโหมด Production**
   ```bash
   npm start
   ```

5. **เปิดเว็บไซต์**
   - เปิดเบราว์เซอร์และไปที่: `http://localhost:3000`

## 📁 โครงสร้างโปรเจกต์

```
pizza-paradise/
├── app.js                 # ไฟล์หลักของแอปพลิเคชัน
├── package.json           # ข้อมูล dependencies และ scripts
├── package-lock.json      # Lock file สำหรับ dependencies
├── README.md             # เอกสารนี้
├── public/               # ไฟล์ static
│   ├── css/
│   │   └── style.css     # CSS หลักของเว็บไซต์
│   ├── js/
│   │   └── main.js       # JavaScript หลักของเว็บไซต์
│   └── images/           # โฟลเดอร์สำหรับรูปภาพ
└── views/                # EJS Templates
    ├── index.ejs         # หน้าหลัก (เมนูพิซซ่า)
    ├── about.ejs         # หน้าเกี่ยวกับเรา
    └── contact.ejs       # หน้าติดต่อ
```

## 🍕 ข้อมูลเมนูพิซซ่า

### ประเภทพิซซ่า
1. **Classic** 🍕 - พิซซ่าแบบคลาสสิก
2. **Premium** 🍖 - พิซซ่าพรีเมียม
3. **Vegetarian** 🥬 - พิซซ่าเจ

### เมนูที่มี (9 รายการ)
- Margherita Classic
- Pepperoni Supreme
- Hawaiian Paradise
- Meat Lovers Deluxe
- Seafood Special
- BBQ Chicken Premium
- Veggie Garden
- Mushroom Delight
- Spinach & Feta

## 🎨 ฟีเจอร์ UI/UX

### การแสดงผล
- **Icon-based Design**: ใช้ emoji icons แทนรูปภาพ
- **Gradient Backgrounds**: พื้นหลังแบบ gradient สวยงาม
- **Hover Effects**: เอฟเฟกต์เมื่อเลื่อนเมาส์
- **Smooth Animations**: การเคลื่อนไหวที่นุ่มนวล

### ฟังก์ชันการทำงาน
- **Category Filter**: กรองเมนูตามประเภท
- **Order Buttons**: ปุ่มสั่งซื้อพร้อม feedback
- **Contact Form**: ฟอร์มติดต่อพร้อม validation
- **Scroll to Top**: ปุ่มกลับขึ้นด้านบน
- **Responsive Navigation**: เมนูที่ปรับตัวตามขนาดหน้าจอ

## 📱 Responsive Design

- **Desktop**: แสดงผลแบบ grid layout
- **Tablet**: ปรับ layout ให้เหมาะสม
- **Mobile**: แสดงผลแบบ single column

## 🛠️ Scripts ที่มี

```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  }
}
```

## 📦 Dependencies

- **express**: Web framework สำหรับ Node.js
- **ejs**: Template engine
- **nodemon**: Development tool สำหรับ auto-restart

## 🌟 การพัฒนาต่อ

### ฟีเจอร์ที่สามารถเพิ่มได้
- ระบบตะกร้าสินค้า (Shopping Cart)
- ระบบสมาชิก (User Authentication)
- ระบบชำระเงิน (Payment Integration)
- ฐานข้อมูล (Database Integration)
- API สำหรับ Mobile App
- ระบบจัดการคำสั่งซื้อ (Order Management)

### การปรับปรุง
- เพิ่มรูปภาพจริงแทน emoji icons
- ปรับปรุง SEO
- เพิ่ม Progressive Web App (PWA)
- ปรับปรุงประสิทธิภาพ (Performance Optimization)

## 📞 ข้อมูลติดต่อ

**Pizza Paradise**
- 📍 ที่อยู่: 123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110
- 📞 โทรศัพท์: 02-123-4567
- 📧 อีเมล: info@pizzaparadise.com
- 🕒 เวลาทำการ: จันทร์-อาทิทย์ 10:00-22:00 น.

## 📄 License

โปรเจกต์นี้สร้างขึ้นเพื่อการศึกษาและพัฒนาทักษะ

---

**สร้างด้วย ❤️ โดยใช้ Node.js และ Express.js**