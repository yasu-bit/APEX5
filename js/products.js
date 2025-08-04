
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
                title: "Smart Watch",
                price: 199.99,
                category: "electronics",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
                description: "Advanced smartwatch with health tracking"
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
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 8,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 9,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 10,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 11,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 12,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 13,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 14,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 15,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 16,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 17,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 18,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 19,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 20,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 21,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 22,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 23,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 24,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 25,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 26,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 27,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 28,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 29,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 30,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 31,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 32,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 33,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 34,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 35,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 36,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 37,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 38,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 39,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 40,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 41,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 42,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 43,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 44,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 45,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 46,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 47,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 48,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 49,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 50,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 51,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 52,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 53,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 54,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 55,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 56,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 57,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 58,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 59,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 60,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 61,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 62,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 63,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 64,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 65,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 66,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 67,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 68,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 69,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 70,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 71,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 72,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 73,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            {
                id: 74,
                title: "Laptop Stand",
                price: 49.99,
                category: "home",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
                description: "Adjustable aluminum laptop stand"
            },
            
                id
            ]