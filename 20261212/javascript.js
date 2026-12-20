
const contactForm = document.getElementById('contactForm');

// ดักจับเหตุการณ์เมื่อมีการกดส่งฟอร์ม ('submit')
contactForm.addEventListener('submit', function(event) {
    // ดึงค่าจากช่องกรอกข้อมูล และใช้ .trim() เพื่อตัดช่องว่างหน้า-หลังออก
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    // คำใบ้ 13: ดึงค่าจากช่อง 'message' และตัดช่องว่างออกเช่นกัน
    const message = document.getElementById('message').value.trim();


    if (fullname === '' || email === '' || message === '') {
        alert('กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง!');
    } else {
        // แสดงผล Alert แจ้งเตือนเมื่อกรอกข้อมูลครบถ้วนแล้ว
        alert('ส่งข้อความเสร็จสิ้น');
        
        // ล้างค่าในฟอร์มหลังจากส่งสำเร็จ
        contactForm.reset();
    }
});