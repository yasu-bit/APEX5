
const products = [
    {
        id: 1,
        title: "Wireless Headphones",
        price: 99.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
        description: "Premium wireless headphones with noise cancellation"
    },
    {
        id: 2,
        title: "Smart Watch",
        price: 199.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
        description: "Advanced smartwatch with health tracking"
    },
    {
        id: 3,
        title: "Designer T-Shirt",
        price: 29.99,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
        description: "Comfortable designer t-shirt"
    },
    {
        id: 4,
        title: "Home Decor Set",
        price: 149.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80",
                description: "Modern home decor set"
            },
            {
                id: 5,
                title: "Skincare Kit",
                price: 79.99,
                category: "beauty",
                image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
                description: "Complete skincare routine kit"
            },
            {
                id: 6,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 7,
                title: "Summer Dress",
                price: 59.99,
                category: "fashion",
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80",
                description: "Elegant summer dress"
            },
            {
                id: 8,
                title: "Coffee Maker",
                price: 89.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
                description: "Programmable coffee maker"
            }
        ];


let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 12;


function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const productsToShow = filteredProducts.slice(start, end);

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-product-id', product.id);

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
        </div>
        `;

        productsGrid.appendChild(productCard);
    });

    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        if (end >= filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }
}


function filterProducts(category) {
    currentPage = 1;
    filteredProducts = category === 'all' ? [...products] : products.filter(p => p.category === category);
    renderProducts();
}


renderProducts();
