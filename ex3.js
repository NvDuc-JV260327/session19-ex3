// 1. Khai báo các phần tử DOM cần thiết
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const rememberCheckbox = document.getElementById('remember');

// Tách tài khoản mẫu để kiểm tra (Email & Password trùng khớp)
const VALID_EMAIL = "admin@gmail.com";
const VALID_PASSWORD = "admin@gmail.com"; // Đề bài yêu cầu Email & Password trùng khớp


// 2. Chức năng: Ẩn/Hiện mật khẩu dạng Text
togglePassword.addEventListener('click', function () {
    // Kiểm tra type hiện tại và chuyển đổi qua lại giữa 'password' và 'text'
    const isPassword = passwordInput.getAttribute('type') === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    
    // Đổi icon con mắt đóng/mở tương ứng
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});


// 3. Chức năng: Xử lý khi Submit Form Đăng nhập
loginForm.addEventListener('submit', function (event) {
    // Ngăn chặn hành động reload trang mặc định của form
    event.preventDefault(); 

    // Lấy giá trị user nhập vào và xóa khoảng trắng thừa ở 2 đầu
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // KIỂM TRA 1: Email không được bỏ trống
    if (emailValue === "") {
        alert("Email không được bỏ trống!");
        emailInput.focus();
        return;
    }

    // KIỂM TRA 2: Email & Password trùng khớp (theo đúng đề bài)
    // Ở đây hiểu theo 2 nghĩa: 
    // Nghĩa 1: Chuỗi user nhập ở ô Email phải giống hệt chuỗi ở ô Password (emailValue === passwordValue)
    // Nghĩa 2: Trùng khớp với tài khoản mẫu trên hệ thống. 
    // Đoạn code dưới đây đáp ứng cả 2: Vừa trùng nhau, vừa đúng tài khoản hệ thống.
    if (emailValue !== passwordValue) {
        alert("Đăng nhập thất bại: Email và Password phải trùng khớp nhau!");
        return;
    }

    if (emailValue !== VALID_EMAIL || passwordValue !== VALID_PASSWORD) {
        alert("Tài khoản hoặc mật khẩu không chính xác!");
        return;
    }

    // XỬ LÝ: Ghi nhớ tài khoản trong 24 giờ
    if (rememberCheckbox.checked) {
        const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000); // Thời gian hiện tại + 24 giờ tính bằng mili-giây
        const loginData = {
            email: emailValue,
            expiry: expiryTime
        };
        // Lưu vào localStorage dưới dạng chuỗi JSON
        localStorage.setItem('rememberedUser', JSON.stringify(loginData));
    } else {
        // Nếu không tick thì xóa dữ liệu cũ (nếu có)
        localStorage.removeItem('rememberedUser');
    }

    // THÀNH CÔNG: Thông báo và chuyển hướng sang trang chủ
    alert("Đăng nhập thành công!");
    window.location.href = "homepage.html"; // Tên trang chủ sau khi chuyển trang
});


// 4. Chức năng mở rộng: Tự động điền nếu còn trong thời gian 24 giờ (Khi load lại trang)
window.addEventListener('DOMContentLoaded', () => {
    const savedData = localStorage.getItem('rememberedUser');
    
    if (savedData) {
        const loginData = JSON.parse(savedData);
        const currentTime = new Date().getTime();

        // Kiểm tra xem đã quá 24 giờ chưa
        if (currentTime < loginData.expiry) {
            // Chưa quá 24h -> Tự động điền Email vào ô nhập
            emailInput.value = loginData.email;
            rememberCheckbox.checked = true;
        } else {
            // Quá 24h -> Xóa dữ liệu hết hạn
            localStorage.removeItem('rememberedUser');
        }
    }
});