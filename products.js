document.addEventListener('DOMContentLoaded', function () {
    const productListElement = document.getElementById('product-list');

    // ダミーの商品データ
    const products = [
        {
            id: 'p101',
            name: 'プレミアムTシャツ',
            price: 8800,
            image: 'placeholder_item1.jpg',
            description: '上質なコットンを使用した、肌触り抜群のTシャツです。'
        },
        {
            id: 'p102',
            name: 'スリムフィットデニム',
            price: 15400,
            image: 'placeholder_item2.jpg',
            description: 'どんなトップスにも合わせやすい、定番のスリムフィットデニム。'
        },
        {
            id: 'p103',
            name: 'オーバーサイズスウェット',
            price: 12100,
            image: 'placeholder_sweat.jpg',
            description: 'トレンドのオーバーサイズシルエットで、ゆったりとした着心地。'
        },
        {
            id: 'p104',
            name: 'リネンブレンドシャツ',
            price: 9900,
            image: 'placeholder_shirt.jpg',
            description: '涼しげなリネン素材で、これからの季節にぴったりな一枚。'
        },
    ];

    function renderProducts() {
        productListElement.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('item-card', 'product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">¥ ${product.price.toLocaleString()}</p>
                <button class="btn add-to-cart-btn" data-product-id="${product.id}">カートに追加</button>
            `;
            productListElement.appendChild(productCard);
        });

        // カートに追加ボタンのイベントリスナーを設定
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const productToAdd = products.find(p => p.id === productId);
                if (productToAdd) {
                    cart.addItem(productToAdd);
                }
            });
        });
    }

    renderProducts();
});