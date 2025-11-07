document.addEventListener('DOMContentLoaded', function () {
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartSummaryElement = document.getElementById('cart-summary');
    const emptyCartMessage = document.getElementById('empty-cart-message');

    function renderCart() {
        cartItemsElement.innerHTML = '';

        if (cart.items.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartSummaryElement.style.display = 'none';
            return;
        } else {
            emptyCartMessage.style.display = 'none';
            cartSummaryElement.style.display = 'block';
        }

        cart.items.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.classList.add('cart-item');
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="price">¥ ${item.price.toLocaleString()}</p>
                </div>
                <div class="cart-item-actions">
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-product-id="${item.id}">
                    <button class="remove-item-btn" data-product-id="${item.id}">削除</button>
                </div>
            `;
            cartItemsElement.appendChild(cartItemElement);
        });

        cartTotalElement.textContent = `¥ ${cart.getCartTotal().toLocaleString()}`;

        // 数量変更イベントリスナー
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const productId = e.target.dataset.productId;
                const newQuantity = e.target.value;
                cart.updateQuantity(productId, newQuantity);
                renderCart();
            });
        });

        // 削除ボタンイベントリスナー
        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                cart.removeItem(productId);
                renderCart();
            });
        });
    }

    renderCart();
});