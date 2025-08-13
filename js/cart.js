// Cart JavaScript - Xử lý giỏ hàng

class CartManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCartUI();
    }

    setupEventListeners() {
        // Event delegation cho các nút thêm vào giỏ hàng
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                this.addToCart(e.target);
            }
            
            if (e.target.classList.contains('buy-now')) {
                this.buyNow(e.target);
            }
            
            if (e.target.classList.contains('quantity-btn')) {
                this.updateQuantity(e.target);
            }
            
            if (e.target.classList.contains('remove-item')) {
                this.removeFromCart(e.target);
            }
        });

        // Xử lý mở/đóng popup giỏ hàng
        const cartIcon = document.querySelector('.cart-icon');
        const cartPopup = document.querySelector('.cart-popup');
        const overlay = document.querySelector('.overlay');

        if (cartIcon) {
            cartIcon.addEventListener('click', () => {
                this.showCartPopup();
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                this.hideCartPopup();
            });
        }

        // Xử lý nút xóa toàn bộ giỏ hàng
        const clearCartBtn = document.querySelector('.clear-cart');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => {
                this.clearCart();
            });
        }
    }

    addToCart(btn) {
        const productId = btn.getAttribute('data-product-id');
        const productName = btn.getAttribute('data-product-name');
        const productPrice = parseInt(btn.getAttribute('data-product-price'));
        const productImage = btn.getAttribute('data-product-image');

        // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showMessage('Đã thêm vào giỏ hàng!', 'success');
    }

    buyNow(btn) {
        // Thêm vào giỏ hàng trước
        this.addToCart(btn);
        
        // Hiển thị thông báo và chuyển hướng
        this.showMessage('Đã thêm vào giỏ hàng! Chuyển đến trang thanh toán...', 'success');
        
        // Chuyển đến trang thanh toán sau 1 giây
        setTimeout(() => {
          // Có thể thay đổi URL này thành trang thanh toán thực tế
          alert('Chức năng thanh toán sẽ được phát triển sau!');
          // window.location.href = 'checkout.html';
        }, 1000);
    }

    updateQuantity(btn) {
        const productId = btn.getAttribute('data-product-id');
        const action = btn.getAttribute('data-action');
        
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (action === 'increase') {
                item.quantity += 1;
            } else if (action === 'decrease') {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    this.removeFromCart(btn);
                    return;
                }
            }
            this.saveCart();
            this.updateCartUI();
        }
    }

    removeFromCart(btn) {
        const productId = btn.getAttribute('data-product-id');
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
        this.showMessage('Đã xóa sản phẩm khỏi giỏ hàng!', 'info');
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartUI() {
        // Update cart count in header
        const cartCount = document.querySelector('#popup_card span');
        if (cartCount) {
            cartCount.textContent = this.getCartCount();
        }

        // Update cart popup content
        this.updateCartPopup();
    }

    updateCartPopup() {
        const cartTable = document.querySelector('.popup_shopping tbody');
        const cartTotal = document.querySelector('.cart-total strong');
        if (!cartTable) return;

        if (this.cart.length === 0) {
            cartTable.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 20px;">
                        <p>Giỏ hàng trống</p>
                        <a href="index.html" style="color: #667eea; text-decoration: none;">
                            Tiếp tục mua sắm
                        </a>
                    </p>
                </tr>
            `;
            if (cartTotal) {
                cartTotal.textContent = 'Tổng cộng: 0đ';
            }
        } else {
            cartTable.innerHTML = this.cart.map((item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                            <span>${item.name}</span>
                        </div>
                    </td>
                    <td>${item.price.toLocaleString('vi-VN')}đ</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 5px;">
                            <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease" 
                                    style="background: #e74c3c; color: white; border: none; border-radius: 3px; width: 25px; height: 25px; cursor: pointer;">-</button>
                            <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                            <button class="quantity-btn" data-product-id="${item.id}" data-action="increase"
                                    style="background: #27ae60; color: white; border: none; border-radius: 3px; width: 25px; height: 25px; cursor: pointer;">+</button>
                        </div>
                    </td>
                    <td>
                        <button class="remove-item" data-product-id="${item.id}"
                                style="background: #e74c3c; color: white; border: none; border-radius: 3px; padding: 5px 10px; cursor: pointer;">
                            Xóa
                        </button>
                    </td>
                </tr>
            `).join('');

            // Update total
            if (cartTotal) {
                cartTotal.textContent = `Tổng cộng: ${this.getCartTotal().toLocaleString('vi-VN')}đ`;
            }
        }
    }

    showCartPopup() {
        const popup = document.querySelector('.popup_shopping');
        const overlay = document.querySelector('.overlay');
        
        if (popup && overlay) {
            popup.classList.add('active');
            overlay.classList.add('active');
        }
    }

    hideCartPopup() {
        const popup = document.querySelector('.popup_shopping');
        const overlay = document.querySelector('.overlay');
        
        if (popup && overlay) {
            popup.classList.remove('active');
            overlay.classList.remove('active');
        }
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

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
        this.showMessage('Đã xóa toàn bộ giỏ hàng!', 'success');
    }
}

// Initialize cart manager
const cartManager = new CartManager();
