// カートデータの管理
const cart = {
    items: [],

    init() {
        // ローカルストレージからカートを読み込む
        const storedCart = localStorage.getItem('ourbrand_cart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
        }
        this.updateCartCount();
    },

    save() {
        // カートをローカルストレージに保存する
        localStorage.setItem('ourbrand_cart', JSON.stringify(this.items));
        this.updateCartCount();
    },

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.save();
        alert(`${product.name} をカートに追加しました！`);
    },

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    },

    updateQuantity(productId, newQuantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(newQuantity, 10);
            if (item.quantity <= 0) {
                this.removeItem(productId);
            }
            this.save();
        }
    },

    getCartTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    clearCart() {
        this.items = [];
        this.save();
    },

    updateCartCount() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    }
};

// ページロード時にカートを初期化
document.addEventListener('DOMContentLoaded', () => {
    cart.init();
});

// 購入手続きボタンのダミー処理
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'checkout-button') {
        alert('購入手続きへ進みます！（この機能はダミーです）');
    }
});

// カートを空にするボタンの処理
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'clear-cart-button') {
        if (confirm('カートの内容をすべて削除してもよろしいですか？')) {
            cart.clearCart();
            if (window.location.pathname.includes('cart.html')) {
                location.reload();
            }
        }
    }
});