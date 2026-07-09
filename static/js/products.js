const products = [
    {
        "id": 1,
        "name": "Essential T-Shirts",
        "category": "MEN'S WEAR / T-SHIRTS",
        "price": 340,
        "oldPrice": 460,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality essential t-shirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Navy",
            "Black",
            "White"
        ],
        "rating": 4.3,
        "stock": 49,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 2,
        "name": "Minimalist T-Shirts",
        "category": "MEN'S WEAR / T-SHIRTS",
        "price": 2050,
        "oldPrice": 2280,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality minimalist t-shirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Grey",
            "Beige",
            "Olive",
            "Black"
        ],
        "rating": 4.6,
        "stock": 19,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 3,
        "name": "Luxury Shirts",
        "category": "MEN'S WEAR / SHIRTS",
        "price": 2340,
        "oldPrice": 2680,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500"
        ],
        "description": "A high-quality luxury shirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "White"
        ],
        "rating": 4.2,
        "stock": 6,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 4,
        "name": "Classic Shirts",
        "category": "MEN'S WEAR / SHIRTS",
        "price": 740,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality classic shirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Navy",
            "Black",
            "Grey"
        ],
        "rating": 4.9,
        "stock": 7,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 5,
        "name": "Luxury Hoodies",
        "category": "MEN'S WEAR / HOODIES",
        "price": 1070,
        "oldPrice": 1220,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500"
        ],
        "description": "A high-quality luxury hoodies featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Navy",
            "Beige",
            "White"
        ],
        "rating": 4.4,
        "stock": 12,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 6,
        "name": "Urban Hoodies",
        "category": "MEN'S WEAR / HOODIES",
        "price": 940,
        "oldPrice": 1070,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality urban hoodies featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "Navy",
            "Black",
            "White"
        ],
        "rating": 4.5,
        "stock": 13,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 7,
        "name": "Signature Jackets",
        "category": "MEN'S WEAR / JACKETS",
        "price": 360,
        "oldPrice": 530,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500"
        ],
        "description": "A high-quality signature jackets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Grey",
            "Beige",
            "Olive",
            "Black"
        ],
        "rating": 4.8,
        "stock": 34,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 8,
        "name": "Premium Jackets",
        "category": "MEN'S WEAR / JACKETS",
        "price": 1890,
        "oldPrice": 2320,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality premium jackets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "White",
            "Olive"
        ],
        "rating": 5.0,
        "stock": 37,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 9,
        "name": "Premium Jeans",
        "category": "MEN'S WEAR / JEANS",
        "price": 700,
        "oldPrice": 1000,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500"
        ],
        "description": "A high-quality premium jeans featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Black",
            "Grey",
            "White",
            "Olive"
        ],
        "rating": 4.9,
        "stock": 17,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 10,
        "name": "Signature Jeans",
        "category": "MEN'S WEAR / JEANS",
        "price": 1010,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality signature jeans featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Navy",
            "Black",
            "Grey",
            "Beige"
        ],
        "rating": 4.5,
        "stock": 35,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 11,
        "name": "Signature Cargo Pants",
        "category": "MEN'S WEAR / CARGO PANTS",
        "price": 1060,
        "oldPrice": 1430,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality signature cargo pants featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Black",
            "Navy"
        ],
        "rating": 4.9,
        "stock": 47,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 12,
        "name": "Modern Cargo Pants",
        "category": "MEN'S WEAR / CARGO PANTS",
        "price": 620,
        "oldPrice": 800,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality modern cargo pants featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Grey",
            "Navy"
        ],
        "rating": 4.1,
        "stock": 19,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 13,
        "name": "Signature Shorts",
        "category": "MEN'S WEAR / SHORTS",
        "price": 1380,
        "oldPrice": 1510,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality signature shorts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Grey",
            "White",
            "Navy"
        ],
        "rating": 4.3,
        "stock": 8,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 14,
        "name": "Signature Shorts",
        "category": "MEN'S WEAR / SHORTS",
        "price": 1240,
        "oldPrice": 1480,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality signature shorts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "White",
            "Beige"
        ],
        "rating": 4.8,
        "stock": 15,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 15,
        "name": "Essential Sweatshirts",
        "category": "MEN'S WEAR / SWEATSHIRTS",
        "price": 1370,
        "oldPrice": 1470,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality essential sweatshirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "Navy",
            "White",
            "Black"
        ],
        "rating": 4.5,
        "stock": 6,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 16,
        "name": "Premium Sweatshirts",
        "category": "MEN'S WEAR / SWEATSHIRTS",
        "price": 1750,
        "oldPrice": 2250,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality premium sweatshirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Black",
            "Navy",
            "White"
        ],
        "rating": 4.7,
        "stock": 23,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 17,
        "name": "Essential Dresses",
        "category": "WOMEN'S WEAR / DRESSES",
        "price": 320,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality essential dresses featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "Navy",
            "Black"
        ],
        "rating": 4.3,
        "stock": 14,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 18,
        "name": "Modern Dresses",
        "category": "WOMEN'S WEAR / DRESSES",
        "price": 860,
        "oldPrice": 1200,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality modern dresses featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Black",
            "Beige",
            "Grey",
            "Olive"
        ],
        "rating": 4.5,
        "stock": 50,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 19,
        "name": "Minimalist Tops",
        "category": "WOMEN'S WEAR / TOPS",
        "price": 620,
        "oldPrice": 850,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality minimalist tops featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Beige",
            "Grey"
        ],
        "rating": 4.9,
        "stock": 9,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 20,
        "name": "Urban Tops",
        "category": "WOMEN'S WEAR / TOPS",
        "price": 2500,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality urban tops featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Grey",
            "Olive",
            "Beige"
        ],
        "rating": 4.8,
        "stock": 28,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 21,
        "name": "Modern Jeans",
        "category": "WOMEN'S WEAR / JEANS",
        "price": 2030,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality modern jeans featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Grey",
            "Olive"
        ],
        "rating": 4.6,
        "stock": 11,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 22,
        "name": "Minimalist Jeans",
        "category": "WOMEN'S WEAR / JEANS",
        "price": 1460,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality minimalist jeans featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Grey",
            "White",
            "Black",
            "Olive"
        ],
        "rating": 4.1,
        "stock": 31,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 23,
        "name": "Urban Skirts",
        "category": "WOMEN'S WEAR / SKIRTS",
        "price": 2090,
        "oldPrice": 2580,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality urban skirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "Olive",
            "Grey",
            "Navy"
        ],
        "rating": 4.2,
        "stock": 37,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 24,
        "name": "Modern Skirts",
        "category": "WOMEN'S WEAR / SKIRTS",
        "price": 840,
        "oldPrice": 990,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500"
        ],
        "description": "A high-quality modern skirts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Black",
            "Grey",
            "Beige"
        ],
        "rating": 4.9,
        "stock": 44,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 25,
        "name": "Urban Hoodies",
        "category": "WOMEN'S WEAR / HOODIES",
        "price": 1690,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality urban hoodies featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Navy",
            "Black"
        ],
        "rating": 4.1,
        "stock": 32,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 26,
        "name": "Modern Hoodies",
        "category": "WOMEN'S WEAR / HOODIES",
        "price": 1960,
        "oldPrice": 2450,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality modern hoodies featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "Navy"
        ],
        "rating": 4.7,
        "stock": 7,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 27,
        "name": "Luxury Jackets",
        "category": "WOMEN'S WEAR / JACKETS",
        "price": 2090,
        "oldPrice": 2560,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality luxury jackets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Black",
            "White"
        ],
        "rating": 4.4,
        "stock": 49,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 28,
        "name": "Modern Jackets",
        "category": "WOMEN'S WEAR / JACKETS",
        "price": 2350,
        "oldPrice": 2700,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality modern jackets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Olive",
            "Black"
        ],
        "rating": 4.7,
        "stock": 24,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 29,
        "name": "Minimalist Co-ord Sets",
        "category": "WOMEN'S WEAR / CO-ORD SETS",
        "price": 2260,
        "oldPrice": 2630,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality minimalist co-ord sets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "White",
            "Olive",
            "Grey"
        ],
        "rating": 5.0,
        "stock": 47,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 30,
        "name": "Premium Co-ord Sets",
        "category": "WOMEN'S WEAR / CO-ORD SETS",
        "price": 680,
        "oldPrice": 950,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality premium co-ord sets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Navy",
            "Beige",
            "Olive",
            "Black"
        ],
        "rating": 4.3,
        "stock": 45,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 31,
        "name": "Essential Kurtis",
        "category": "WOMEN'S WEAR / KURTIS",
        "price": 1470,
        "oldPrice": 1830,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality essential kurtis featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Black",
            "White"
        ],
        "rating": 4.1,
        "stock": 20,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 32,
        "name": "Modern Kurtis",
        "category": "WOMEN'S WEAR / KURTIS",
        "price": 2080,
        "oldPrice": 2340,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality modern kurtis featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "colors": [
            "Beige",
            "White",
            "Black"
        ],
        "rating": 4.0,
        "stock": 28,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 33,
        "name": "Classic Watches",
        "category": "ACCESSORIES / WATCHES",
        "price": 1000,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality classic watches featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Beige",
            "Black",
            "Olive"
        ],
        "rating": 4.0,
        "stock": 11,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 34,
        "name": "Minimalist Watches",
        "category": "ACCESSORIES / WATCHES",
        "price": 1750,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality minimalist watches featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Beige",
            "Navy",
            "Black"
        ],
        "rating": 4.7,
        "stock": 46,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 35,
        "name": "Modern Sunglasses",
        "category": "ACCESSORIES / SUNGLASSES",
        "price": 830,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality modern sunglasses featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Grey"
        ],
        "rating": 4.5,
        "stock": 50,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 36,
        "name": "Luxury Sunglasses",
        "category": "ACCESSORIES / SUNGLASSES",
        "price": 2170,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality luxury sunglasses featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Olive"
        ],
        "rating": 4.8,
        "stock": 28,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 37,
        "name": "Classic Wallets",
        "category": "ACCESSORIES / WALLETS",
        "price": 570,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality classic wallets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Beige",
            "White"
        ],
        "rating": 4.9,
        "stock": 33,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 38,
        "name": "Luxury Wallets",
        "category": "ACCESSORIES / WALLETS",
        "price": 1680,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality luxury wallets featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Olive"
        ],
        "rating": 4.5,
        "stock": 37,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 39,
        "name": "Luxury Belts",
        "category": "ACCESSORIES / BELTS",
        "price": 1520,
        "oldPrice": 1960,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality luxury belts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Grey",
            "Beige"
        ],
        "rating": 4.0,
        "stock": 32,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 40,
        "name": "Luxury Belts",
        "category": "ACCESSORIES / BELTS",
        "price": 1660,
        "oldPrice": 1920,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality luxury belts featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Olive",
            "Navy",
            "Black",
            "Beige"
        ],
        "rating": 5.0,
        "stock": 27,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 41,
        "name": "Signature Bags",
        "category": "ACCESSORIES / BAGS",
        "price": 2350,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality signature bags featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Grey",
            "White"
        ],
        "rating": 4.1,
        "stock": 16,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 42,
        "name": "Essential Bags",
        "category": "ACCESSORIES / BAGS",
        "price": 1500,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality essential bags featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "White",
            "Olive",
            "Grey"
        ],
        "rating": 4.5,
        "stock": 19,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 43,
        "name": "Premium Caps",
        "category": "ACCESSORIES / CAPS",
        "price": 1910,
        "oldPrice": 2050,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality premium caps featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Black",
            "Beige"
        ],
        "rating": 4.3,
        "stock": 20,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 44,
        "name": "Signature Caps",
        "category": "ACCESSORIES / CAPS",
        "price": 1650,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality signature caps featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Black",
            "Navy",
            "Beige",
            "White"
        ],
        "rating": 4.5,
        "stock": 10,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 45,
        "name": "Premium Chains",
        "category": "ACCESSORIES / CHAINS",
        "price": 410,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality premium chains featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Beige",
            "Olive",
            "Black"
        ],
        "rating": 4.9,
        "stock": 27,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 46,
        "name": "Modern Chains",
        "category": "ACCESSORIES / CHAINS",
        "price": 1250,
        "oldPrice": 1590,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality modern chains featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Olive",
            "Beige",
            "White"
        ],
        "rating": 4.6,
        "stock": 41,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 47,
        "name": "Modern Rings",
        "category": "ACCESSORIES / RINGS",
        "price": 2330,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality modern rings featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Navy",
            "Olive"
        ],
        "rating": 4.6,
        "stock": 15,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 48,
        "name": "Modern Rings",
        "category": "ACCESSORIES / RINGS",
        "price": 940,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality modern rings featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "One Size"
        ],
        "colors": [
            "Olive",
            "White"
        ],
        "rating": 4.2,
        "stock": 6,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 49,
        "name": "Premium Sneakers",
        "category": "FOOTWEAR / SNEAKERS",
        "price": 1400,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality premium sneakers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Navy",
            "Grey",
            "Olive",
            "Beige"
        ],
        "rating": 4.6,
        "stock": 28,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 50,
        "name": "Essential Sneakers",
        "category": "FOOTWEAR / SNEAKERS",
        "price": 1140,
        "oldPrice": 1430,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality essential sneakers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Olive",
            "Grey",
            "White"
        ],
        "rating": 4.6,
        "stock": 35,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 51,
        "name": "Urban Running Shoes",
        "category": "FOOTWEAR / RUNNING SHOES",
        "price": 340,
        "oldPrice": 720,
        "image": "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1434389678278-be43e498c418?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality urban running shoes featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "White",
            "Navy"
        ],
        "rating": 4.9,
        "stock": 10,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 52,
        "name": "Minimalist Running Shoes",
        "category": "FOOTWEAR / RUNNING SHOES",
        "price": 1270,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality minimalist running shoes featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Black",
            "Beige",
            "White",
            "Navy"
        ],
        "rating": 4.2,
        "stock": 29,
        "isNew": false,
        "isSale": false
    },
    {
        "id": 53,
        "name": "Signature Boots",
        "category": "FOOTWEAR / BOOTS",
        "price": 1270,
        "oldPrice": 1760,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality signature boots featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Olive",
            "Grey",
            "Beige"
        ],
        "rating": 4.5,
        "stock": 7,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 54,
        "name": "Luxury Boots",
        "category": "FOOTWEAR / BOOTS",
        "price": 1400,
        "oldPrice": 1720,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality luxury boots featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Grey",
            "Black",
            "Beige",
            "White"
        ],
        "rating": 4.1,
        "stock": 11,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 55,
        "name": "Modern Loafers",
        "category": "FOOTWEAR / LOAFERS",
        "price": 1220,
        "oldPrice": 1440,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality modern loafers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Black",
            "Grey",
            "Beige",
            "Olive"
        ],
        "rating": 4.7,
        "stock": 18,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 56,
        "name": "Luxury Loafers",
        "category": "FOOTWEAR / LOAFERS",
        "price": 1520,
        "oldPrice": 1900,
        "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500"
        ],
        "description": "A high-quality luxury loafers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Beige",
            "White",
            "Olive",
            "Grey"
        ],
        "rating": 4.3,
        "stock": 32,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 57,
        "name": "Minimalist Sandals",
        "category": "FOOTWEAR / SANDALS",
        "price": 1720,
        "oldPrice": 1880,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500"
        ],
        "description": "A high-quality minimalist sandals featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Grey",
            "Black",
            "Olive"
        ],
        "rating": 4.3,
        "stock": 46,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 58,
        "name": "Modern Sandals",
        "category": "FOOTWEAR / SANDALS",
        "price": 1240,
        "oldPrice": 1570,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
        ],
        "description": "A high-quality modern sandals featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Grey",
            "Olive",
            "Black"
        ],
        "rating": 4.1,
        "stock": 29,
        "isNew": false,
        "isSale": true
    },
    {
        "id": 59,
        "name": "Urban Slippers",
        "category": "FOOTWEAR / SLIPPERS",
        "price": 1290,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1550614000-4b95dd247596?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality urban slippers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Olive",
            "Grey",
            "Black",
            "Navy"
        ],
        "rating": 4.7,
        "stock": 39,
        "isNew": true,
        "isSale": false
    },
    {
        "id": 60,
        "name": "Minimalist Slippers",
        "category": "FOOTWEAR / SLIPPERS",
        "price": 1250,
        "oldPrice": 1410,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality minimalist slippers featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Beige",
            "White"
        ],
        "rating": 4.8,
        "stock": 35,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 61,
        "name": "Modern Formal Shoes",
        "category": "FOOTWEAR / FORMAL SHOES",
        "price": 2050,
        "oldPrice": 2190,
        "image": "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500",
            "https://images.unsplash.com/photo-1515347619362-67fd32626e2a?w=500"
        ],
        "description": "A high-quality modern formal shoes featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Olive",
            "Beige"
        ],
        "rating": 5.0,
        "stock": 12,
        "isNew": true,
        "isSale": true
    },
    {
        "id": 62,
        "name": "Essential Formal Shoes",
        "category": "FOOTWEAR / FORMAL SHOES",
        "price": 1380,
        "oldPrice": null,
        "image": "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
        "gallery": [
            "https://images.unsplash.com/photo-1572495641151-6893696bcbd1?w=500",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        "description": "A high-quality essential formal shoes featuring a sleek design. Perfect for elevating your everyday style.",
        "sizes": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "colors": [
            "Grey",
            "Black",
            "Navy"
        ],
        "rating": 4.0,
        "stock": 16,
        "isNew": false,
        "isSale": false
    }
];


const productContainer = document.getElementById("product-grid");
const search = document.getElementById("search");

function displayProducts(items) {
    if (!productContainer) return;
    productContainer.innerHTML = "";
    
    if (items.length === 0) {
        productContainer.innerHTML = "<p class='col-span-full text-center py-12 text-on-surface-variant'>No products found.</p>";
        return;
    }

    items.forEach(product => {
        productContainer.innerHTML += `
        <div class="group editorial-zoom cursor-pointer" onclick="window.location.href='product-details.html?id=${product.id}'">
            <div class="aspect-[3/4] overflow-hidden rounded-lg bg-surface-container-low mb-6 product-card-shadow transition-transform duration-500 relative">
                ${product.isSale ? '<span class="absolute top-4 left-4 bg-error text-white text-xs font-bold px-2 py-1 rounded">SALE</span>' : ''}
                ${product.isNew ? '<span class="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded">NEW</span>' : ''}
                <img class="w-full h-full object-cover transition-transform duration-700" src="${product.image}" alt="${product.name}"/>
            </div>
            <div class="space-y-1">
                <div class="flex justify-between items-start">
                    <h3 class="font-body-md text-body-md text-on-surface font-semibold uppercase tracking-wider">${product.name}</h3>
                    <button class="text-on-surface-variant hover:text-error transition-colors" onclick="event.stopPropagation(); Wishlist.toggle(products.find(p => p.id === ${product.id}))">
                        <span class="material-symbols-outlined" style="font-variation-settings: 'opsz' 20">favorite</span>
                    </button>
                </div>
                <p class="font-label-caps text-[10px] text-on-surface-variant tracking-widest">${product.category}</p>
                <div class="flex justify-between items-center pt-2">
                    <p class="font-body-md text-body-md text-secondary font-bold">
                        ₹${product.price}
                        ${product.oldPrice ? `<del class="text-on-surface-variant font-normal text-sm ml-2">₹${product.oldPrice}</del>` : ''}
                    </p>
                    <button class="text-primary hover:text-secondary transition-colors" onclick="event.stopPropagation(); Cart.addItem(products.find(p => p.id === ${product.id}))">
                        <span class="material-symbols-outlined">add_shopping_cart</span>
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

if (productContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryQuery = urlParams.get('category');
    
    if (categoryQuery) {
        const filtered = products.filter(p => p.category.toLowerCase().includes(categoryQuery.toLowerCase()));
        displayProducts(filtered);
    } else {
        displayProducts(products);
    }

    if (search) {
        search.addEventListener("keyup", () => {
            const value = search.value.toLowerCase();
            const filteredProducts = products.filter(product =>
                product.name.toLowerCase().includes(value) || 
                product.category.toLowerCase().includes(value) ||
                product.description.toLowerCase().includes(value)
            );
            displayProducts(filteredProducts);
        });
    }
}