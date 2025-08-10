// JavaScript สำหรับเว็บไซต์ขายพิซซ่า
console.log('เว็บไซต์ขายพิซซ่าโหลดเสร็จแล้ว!');

// ฟังก์ชันสำหรับการทำงานเพิ่มเติม
function initializeApp() {
    console.log('แอปพลิเคชันเริ่มต้นแล้ว');
    
    // เพิ่มฟังก์ชันการทำงานที่นี่
    setupEventListeners();
    initializeCategoryFilter();
    initializeOrderButtons();
    initializeContactForm();
}

function setupEventListeners() {
    // เพิ่ม event listeners ที่นี่
    console.log('Event listeners ถูกตั้งค่าแล้ว');
    
    // Smooth scrolling สำหรับ navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ฟังก์ชันสำหรับ Category Filter
function initializeCategoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const pizzaCards = document.querySelectorAll('.pizza-card');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // ลบ active class จากปุ่มทั้งหมด
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // เพิ่ม active class ให้ปุ่มที่คลิก
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            pizzaCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // ตั้งค่าปุ่ม "ทั้งหมด" เป็น active เริ่มต้น
    const allButton = document.querySelector('.filter-btn[data-category="all"]');
    if (allButton) {
        allButton.classList.add('active');
    }
}

// ฟังก์ชันสำหรับปุ่มสั่งซื้อ
function initializeOrderButtons() {
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pizzaCard = this.closest('.pizza-card');
            const pizzaName = pizzaCard.querySelector('h3').textContent;
            const pizzaPrice = pizzaCard.querySelector('.price').textContent;
            
            // แสดง alert สำหรับการสั่งซื้อ (ในการใช้งานจริงจะเป็นการเปิด modal หรือไปหน้าสั่งซื้อ)
            alert(`เพิ่ม ${pizzaName} (${pizzaPrice}) ลงในตะกร้าแล้ว!`);
            
            // เพิ่มเอฟเฟกต์การคลิก
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// ฟังก์ชันสำหรับฟอร์มติดต่อ
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // ดึงข้อมูลจากฟอร์ม
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // ตรวจสอบข้อมูล
            if (!name || !email || !message) {
                alert('กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
                return;
            }
            
            // แสดงข้อความสำเร็จ (ในการใช้งานจริงจะส่งข้อมูลไปยังเซิร์ฟเวอร์)
            alert('ส่งข้อความเรียบร้อยแล้ว! เราจะติดต่อกลับโดยเร็วที่สุด');
            
            // รีเซ็ตฟอร์ม
            this.reset();
        });
    }
}

// ฟังก์ชันสำหรับ Animation
function addFadeInAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ฟังก์ชันสำหรับ Scroll to Top
function initializeScrollToTop() {
    // สร้างปุ่ม scroll to top
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #e74c3c;
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollButton);
    
    // แสดง/ซ่อนปุ่มตามการ scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });
    
    // เพิ่ม event listener สำหรับการคลิก
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// เรียกใช้ฟังก์ชันเมื่อหน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    addFadeInAnimation();
    initializeScrollToTop();
});