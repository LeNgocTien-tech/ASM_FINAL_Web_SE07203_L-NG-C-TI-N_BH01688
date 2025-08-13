// Auth JavaScript - Xử lý đăng ký và đăng nhập

class AuthManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateAuthUI();
    }

    setupEventListeners() {
        // Toggle password visibility
        const togglePasswordBtns = document.querySelectorAll('.toggle-password');
        togglePasswordBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const input = e.target.previousElementSibling;
                const type = input.type === 'password' ? 'text' : 'password';
                input.type = type;
                e.target.classList.toggle('fa-eye');
                e.target.classList.toggle('fa-eye-slash');
            });
        });

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Social login buttons
        const socialButtons = document.querySelectorAll('.btn-social');
        socialButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleSocialLogin(btn.classList.contains('btn-facebook') ? 'facebook' : 'google');
            });
        });
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePassword(password) {
        // Chỉ cần có ít nhất 3 ký tự
        return password.length >= 3;
    }

    validatePhone(phone) {
        // Chấp nhận mọi số điện thoại, chỉ cần có ít nhất 1 ký tự
        return phone.length >= 1;
    }

    showMessage(message, type = 'success') {
        // Tạo toast message
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${type === 'success' ? 'background: #27ae60;' : 'background: #e74c3c;'}
        `;

        document.body.appendChild(toast);

        // Hiển thị toast
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);

        // Ẩn toast sau 3 giây
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    validateForm(formData) {
        const errors = {};

        // Validate email
        if (!formData.email) {
            errors.email = 'Email là bắt buộc';
        } else if (!this.validateEmail(formData.email)) {
            errors.email = 'Email không hợp lệ';
        }

        // Validate password
        if (!formData.password) {
            errors.password = 'Mật khẩu là bắt buộc';
        } else if (!this.validatePassword(formData.password)) {
            errors.password = 'Mật khẩu phải có ít nhất 3 ký tự';
        }

        // Validate confirm password (for register)
        if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Mật khẩu xác nhận không khớp';
        }

        // Validate fullname (for register)
        if (formData.fullname && formData.fullname.trim().length < 2) {
            errors.fullname = 'Họ tên phải có ít nhất 2 ký tự';
        }

        // Validate phone (for register)
        if (formData.phone && !this.validatePhone(formData.phone)) {
            errors.phone = 'Số điện thoại không được để trống';
        }

        return errors;
    }

    handleRegister() {
        const form = document.getElementById('registerForm');
        const formData = new FormData(form);
        const data = {
            fullname: formData.get('fullname'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        };

        // Validate form
        const errors = this.validateForm(data);
        if (Object.keys(errors).length > 0) {
            this.showMessage(Object.values(errors)[0], 'error');
            return;
        }

        // Check if user already exists
        if (this.users.find(user => user.email === data.email)) {
            this.showMessage('Email đã được sử dụng', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            fullname: data.fullname,
            email: data.email,
            phone: data.phone,
            password: this.hashPassword(data.password),
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));

        this.showMessage('Đăng ký thành công! Vui lòng đăng nhập.', 'success');
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }

    handleLogin() {
        const form = document.getElementById('loginForm');
        const formData = new FormData(form);
        const data = {
            email: formData.get('email'),
            password: formData.get('password')
        };

        // Validate form
        const errors = this.validateForm(data);
        if (Object.keys(errors).length > 0) {
            this.showMessage(Object.values(errors)[0], 'error');
            return;
        }

        // Find user
        const user = this.users.find(u => u.email === data.email);
        if (!user) {
            this.showMessage('Email không tồn tại', 'error');
            return;
        }

        // Check password
        if (user.password !== this.hashPassword(data.password)) {
            this.showMessage('Mật khẩu không đúng', 'error');
            return;
        }

        // Login successful
        this.currentUser = {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            phone: user.phone
        };
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

        this.showMessage('Đăng nhập thành công!', 'success');
        
        // Redirect to home page after 1 second
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    handleSocialLogin(provider) {
        this.showMessage(`Đăng nhập bằng ${provider} đang được phát triển`, 'error');
    }

    hashPassword(password) {
        // Simple hash function (in real app, use bcrypt or similar)
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateAuthUI();
        this.showMessage('Đã đăng xuất thành công', 'success');
    }

    updateAuthUI() {
        const authButtons = document.querySelector('.auth__buttons');
        if (!authButtons) return;

        if (this.currentUser) {
            // User is logged in
            authButtons.innerHTML = `
                <a href="profile.html" class="user-info">
                    <i class="fas fa-user"></i>
                    ${this.currentUser.fullname}
                </a>
                <button class="btn-logout" onclick="authManager.logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    Đăng xuất
                </button>
            `;
        } else {
            // User is not logged in
            authButtons.innerHTML = `
                <a href="login.html" class="btn-login">Đăng nhập</a>
                <a href="register.html" class="btn-register">Đăng ký</a>
            `;
        }
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Add CSS for user info and logout button
const style = document.createElement('style');
style.textContent = `
    .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #667eea;
        font-weight: 500;
    }
    
    .btn-logout {
        padding: 10px 20px;
        border-radius: 25px;
        text-decoration: none;
        font-weight: 500;
        transition: all 0.3s ease;
        border: 2px solid #e74c3c;
        background: transparent;
        color: #e74c3c;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .btn-logout:hover {
        background: #e74c3c;
        color: white;
    }
    
    .toast {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;
document.head.appendChild(style);
