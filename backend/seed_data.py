from datetime import datetime

# Product data to seed the database
MOCK_PRODUCTS = [
    {
        "product_id": "1",
        "name": "Classic Pet Portrait Shirt",
        "category": "shirts",
        "price": 24.99,
        "original_price": 29.99,
        "description": "Comfortable cotton shirt perfect for showcasing your pet's portrait with custom engraving.",
        "images": [
            "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop"
        ],
        "sizes": ["XS", "S", "M", "L", "XL"],
        "colors": ["White", "Black", "Navy", "Gray"],
        "rating": 4.8,
        "reviews": 124,
        "in_stock": True,
        "features": ["100% Cotton", "Machine Washable", "Custom Engraving", "Soft Feel"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "2",
        "name": "Premium Pet Name Hoodie",
        "category": "hoodies",
        "price": 39.99,
        "original_price": 49.99,
        "description": "Cozy hoodie with custom pet name engraving. Perfect for cold weather walks.",
        "images": [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop"
        ],
        "sizes": ["S", "M", "L", "XL", "XXL"],
        "colors": ["Black", "Gray", "Maroon", "Navy"],
        "rating": 4.9,
        "reviews": 89,
        "in_stock": True,
        "features": ["50/50 Cotton/Polyester", "Drawstring Hood", "Kangaroo Pocket", "Custom Text"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "3",
        "name": "Funny Pet Quote Shirt",
        "category": "shirts",
        "price": 22.99,
        "original_price": 27.99,
        "description": "Express your love for your pet with funny custom quotes and sayings.",
        "images": [
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop"
        ],
        "sizes": ["XS", "S", "M", "L", "XL"],
        "colors": ["White", "Pink", "Blue", "Yellow"],
        "rating": 4.6,
        "reviews": 156,
        "in_stock": True,
        "features": ["Soft Cotton Blend", "Funny Quotes", "Custom Text", "Comfortable Fit"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "4",
        "name": "Luxury Pet Portrait Hoodie",
        "category": "hoodies",
        "price": 54.99,
        "original_price": 64.99,
        "description": "Premium quality hoodie with high-resolution pet portrait engraving.",
        "images": [
            "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop"
        ],
        "sizes": ["S", "M", "L", "XL"],
        "colors": ["Black", "White", "Gray"],
        "rating": 5.0,
        "reviews": 43,
        "in_stock": True,
        "features": ["Premium Cotton", "HD Portrait Print", "Luxury Feel", "Gift Box Included"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "5",
        "name": "Pet Paw Print Shirt",
        "category": "shirts",
        "price": 19.99,
        "original_price": 24.99,
        "description": "Simple and elegant shirt featuring your pet's actual paw print design.",
        "images": [
            "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop"
        ],
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": ["White", "Black", "Gray", "Navy", "Green"],
        "rating": 4.7,
        "reviews": 92,
        "in_stock": True,
        "features": ["Eco-Friendly Ink", "Actual Paw Print", "100% Cotton", "Durable Print"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "6",
        "name": "Custom Pet Collar",
        "category": "accessories",
        "price": 15.99,
        "original_price": 19.99,
        "description": "Durable pet collar with custom name and phone number engraving.",
        "images": [
            "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop"
        ],
        "sizes": ["Small", "Medium", "Large"],
        "colors": ["Brown", "Black", "Red", "Blue"],
        "rating": 4.5,
        "reviews": 78,
        "in_stock": True,
        "features": ["Leather Material", "Engraved Text", "Adjustable", "Sturdy Buckle"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "7",
        "name": "Custom Pet Portrait Necklace",
        "category": "necklaces",
        "price": 34.99,
        "original_price": 39.99,
        "description": "Beautiful sterling silver necklace with your pet's photo engraved on a heart pendant.",
        "images": [
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop"
        ],
        "sizes": ["16 inch", "18 inch", "20 inch"],
        "colors": ["Silver", "Gold", "Rose Gold"],
        "rating": 4.9,
        "reviews": 156,
        "in_stock": True,
        "features": ["Sterling Silver", "Heart Pendant", "Photo Engraving", "Gift Box Included"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "8",
        "name": "Pet Name Pendant Necklace",
        "category": "necklaces",
        "price": 28.99,
        "original_price": 34.99,
        "description": "Elegant necklace with custom pet name engraving on a circular pendant.",
        "images": [
            "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop"
        ],
        "sizes": ["16 inch", "18 inch", "20 inch", "22 inch"],
        "colors": ["Silver", "Gold", "Rose Gold", "Black"],
        "rating": 4.7,
        "reviews": 89,
        "in_stock": True,
        "features": ["Stainless Steel", "Custom Engraving", "Hypoallergenic", "Water Resistant"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "9",
        "name": "Paw Print Memorial Necklace",
        "category": "necklaces",
        "price": 42.99,
        "original_price": 49.99,
        "description": "Memorial necklace with actual paw print engraving and birthstone accent.",
        "images": [
            "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop"
        ],
        "sizes": ["18 inch", "20 inch"],
        "colors": ["Silver", "Gold"],
        "rating": 5.0,
        "reviews": 67,
        "in_stock": True,
        "features": ["925 Sterling Silver", "Actual Paw Print", "Birthstone Accent", "Memorial Keepsake"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "10",
        "name": "Custom Pet Photo Phone Case",
        "category": "phonecases",
        "price": 24.99,
        "original_price": 29.99,
        "description": "Protective phone case with your pet's high-resolution photo print.",
        "images": [
            "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1580522154071-c6ca47aff98c?w=400&h=400&fit=crop"
        ],
        "sizes": ["iPhone 15", "iPhone 14", "iPhone 13", "Samsung Galaxy S24", "Samsung Galaxy S23"],
        "colors": ["Clear", "Black", "White", "Pink"],
        "rating": 4.6,
        "reviews": 234,
        "in_stock": True,
        "features": ["Drop Protection", "HD Photo Print", "Wireless Charging Compatible", "Easy Installation"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "11",
        "name": "Pet Name Engraved Phone Case",
        "category": "phonecases",
        "price": 22.99,
        "original_price": 27.99,
        "description": "Sleek phone case with laser-engraved pet name and cute paw prints design.",
        "images": [
            "https://images.unsplash.com/photo-1580522154071-c6ca47aff98c?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop"
        ],
        "sizes": ["iPhone 15", "iPhone 14", "iPhone 13", "Samsung Galaxy S24", "Samsung Galaxy S23", "Google Pixel 8"],
        "colors": ["Black", "Navy", "Forest Green", "Burgundy"],
        "rating": 4.8,
        "reviews": 178,
        "in_stock": True,
        "features": ["Laser Engraving", "Shock Absorption", "Precise Cutouts", "Non-Slip Grip"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "product_id": "12",
        "name": "Funny Pet Quote Phone Case",
        "category": "phonecases",
        "price": 19.99,
        "original_price": 24.99,
        "description": "Fun phone case with hilarious pet quotes and your pet's photo combination.",
        "images": [
            "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop"
        ],
        "sizes": ["iPhone 15", "iPhone 14", "iPhone 13", "Samsung Galaxy S24"],
        "colors": ["Multi-color Print", "Black Background", "White Background"],
        "rating": 4.4,
        "reviews": 145,
        "in_stock": True,
        "features": ["Funny Quotes", "Custom Photo", "Durable Print", "Lightweight Design"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

# Category data to seed the database
MOCK_CATEGORIES = [
    {
        "category_id": "all",
        "name": "All Products",
        "slug": "all",
        "created_at": datetime.utcnow()
    },
    {
        "category_id": "shirts",
        "name": "Pet Shirts",
        "slug": "shirts",
        "created_at": datetime.utcnow()
    },
    {
        "category_id": "hoodies",
        "name": "Pet Hoodies",
        "slug": "hoodies",
        "created_at": datetime.utcnow()
    },
    {
        "category_id": "necklaces",
        "name": "Pet Necklaces",
        "slug": "necklaces",
        "created_at": datetime.utcnow()
    },
    {
        "category_id": "phonecases",
        "name": "Pet Phone Cases",
        "slug": "phonecases",
        "created_at": datetime.utcnow()
    },
    {
        "category_id": "accessories",
        "name": "Other Accessories",
        "slug": "accessories",
        "created_at": datetime.utcnow()
    }
]