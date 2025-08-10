const express = require('express')
const app = express()
const port = 3000

// ตั้งค่า EJS เป็น view engine
app.set('view engine', 'ejs')
app.set('views', './views')

// ตั้งค่าให้ใช้ static files (CSS, JS, images)
app.use(express.static('public'))

// Mock data สำหรับพิซซ่า
const pizzaData = {
  pizzas: [
    {
      id: 1,
      name: 'มาร์เกอริต้า',
      description: 'พิซซ่าคลาสสิกด้วยซอสมะเขือเทศ มอซซาเรลล่า และใบโหระพา',
      price: 299,
      image: '/images/margherita.jpg',
      category: 'classic'
    },
    {
      id: 2,
      name: 'เปปเปอโรนี่',
      description: 'พิซซ่าเปปเปอโรนี่แสนอร่อยด้วยชีสมอซซาเรลล่า',
      price: 349,
      image: '/images/pepperoni.jpg',
      category: 'meat'
    },
    {
      id: 3,
      name: 'ฮาวายเอี้ยน',
      description: 'พิซซ่าหวานๆ ด้วยแฮมและสับปะรด',
      price: 379,
      image: '/images/hawaiian.jpg',
      category: 'special'
    },
    {
      id: 4,
      name: 'เนื้อบาร์บีคิว',
      description: 'พิซซ่าเนื้อย่างบาร์บีคิวสไตล์อเมริกัน',
      price: 429,
      image: '/images/bbq-beef.jpg',
      category: 'meat'
    },
    {
      id: 5,
      name: 'ซีฟู้ดดีลักซ์',
      description: 'พิซซ่าซีฟู้ดพรีเมียมด้วยกุ้ง หอยเชลล์ และปลาหมึก',
      price: 499,
      image: '/images/seafood.jpg',
      category: 'seafood'
    },
    {
      id: 6,
      name: 'เวจจี้ซุปรีม',
      description: 'พิซซ่าผักรวมสำหรับคนรักสุขภาพ',
      price: 329,
      image: '/images/veggie.jpg',
      category: 'vegetarian'
    }
  ],
  categories: [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'classic', name: 'คลาสสิก' },
    { id: 'meat', name: 'เนื้อสัตว์' },
    { id: 'seafood', name: 'ซีฟู้ด' },
    { id: 'vegetarian', name: 'เจ/มังสวิรัติ' },
    { id: 'special', name: 'พิเศษ' }
  ]
}

// ข้อมูลร้าน
const storeInfo = {
  name: 'Pizza Paradise',
  description: 'ร้านพิซซ่าอร่อยที่สุดในเมือง ด้วยส่วนผสมคุณภาพสูงและสูตรลับที่ถ่ายทอดมาจากอิตาลี',
  address: '123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110',
  phone: '02-123-4567',
  email: 'info@pizzaparadise.com',
  hours: {
    weekdays: '10:00 - 22:00',
    weekends: '09:00 - 23:00'
  }
}

// Route หน้าแรก - เมนูพิซซ่า
app.get('/', (req, res) => {
  res.render('index', { 
    title: 'Pizza Paradise - เมนูพิซซ่า',
    pizzas: pizzaData.pizzas,
    categories: pizzaData.categories,
    storeInfo: storeInfo
  })
})

// Route เกี่ยวกับเรา
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'เกี่ยวกับเรา - Pizza Paradise',
    storeInfo: storeInfo
  })
})

// Route ติดต่อเรา
app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'ติดต่อเรา - Pizza Paradise',
    storeInfo: storeInfo
  })
})

app.listen(port, () => {
  console.log(`Pizza Paradise server listening at http://localhost:${port}`)
})
