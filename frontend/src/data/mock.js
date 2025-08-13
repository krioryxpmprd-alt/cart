// Mock data for pet engraved products
export const categories = [
  { id: 'all', name: 'All Products', slug: 'all' },
  { id: 'shirts', name: 'Pet Shirts', slug: 'shirts' },
  { id: 'hoodies', name: 'Pet Hoodies', slug: 'hoodies' },
  { id: 'necklaces', name: 'Pet Necklaces', slug: 'necklaces' },
  { id: 'phonecases', name: 'Pet Phone Cases', slug: 'phonecases' },
  { id: 'accessories', name: 'Other Accessories', slug: 'accessories' }
];

export const fonts = [
  { id: 'arial', name: 'Arial', preview: 'font-sans' },
  { id: 'serif', name: 'Times New Roman', preview: 'font-serif' },
  { id: 'script', name: 'Dancing Script', preview: 'font-mono' },
  { id: 'bold', name: 'Impact Bold', preview: 'font-bold' }
];

export const mockProducts = [
  {
    id: '1',
    name: 'Classic Pet Portrait Shirt',
    category: 'shirts',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop'
    ],
    description: 'Comfortable cotton shirt perfect for showcasing your pet\'s portrait with custom engraving.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy', 'Gray'],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    features: ['100% Cotton', 'Machine Washable', 'Custom Engraving', 'Soft Feel']
  },
  {
    id: '2',
    name: 'Premium Pet Name Hoodie',
    category: 'hoodies',
    price: 39.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop'
    ],
    description: 'Cozy hoodie with custom pet name engraving. Perfect for cold weather walks.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Gray', 'Maroon', 'Navy'],
    rating: 4.9,
    reviews: 89,
    inStock: true,
    features: ['50/50 Cotton/Polyester', 'Drawstring Hood', 'Kangaroo Pocket', 'Custom Text']
  },
  {
    id: '3',
    name: 'Funny Pet Quote Shirt',
    category: 'shirts',
    price: 22.99,
    originalPrice: 27.99,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop'
    ],
    description: 'Express your love for your pet with funny custom quotes and sayings.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Pink', 'Blue', 'Yellow'],
    rating: 4.6,
    reviews: 156,
    inStock: true,
    features: ['Soft Cotton Blend', 'Funny Quotes', 'Custom Text', 'Comfortable Fit']
  },
  {
    id: '4',
    name: 'Luxury Pet Portrait Hoodie',
    category: 'hoodies',
    price: 54.99,
    originalPrice: 64.99,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop'
    ],
    description: 'Premium quality hoodie with high-resolution pet portrait engraving.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Gray'],
    rating: 5.0,
    reviews: 43,
    inStock: true,
    features: ['Premium Cotton', 'HD Portrait Print', 'Luxury Feel', 'Gift Box Included']
  },
  {
    id: '5',
    name: 'Pet Paw Print Shirt',
    category: 'shirts',
    price: 19.99,
    originalPrice: 24.99,
    image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
    ],
    description: 'Simple and elegant shirt featuring your pet\'s actual paw print design.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Gray', 'Navy', 'Green'],
    rating: 4.7,
    reviews: 92,
    inStock: true,
    features: ['Eco-Friendly Ink', 'Actual Paw Print', '100% Cotton', 'Durable Print']
  },
  {
    id: '6',
    name: 'Custom Pet Collar',
    category: 'accessories',
    price: 15.99,
    originalPrice: 19.99,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop'
    ],
    description: 'Durable pet collar with custom name and phone number engraving.',
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['Brown', 'Black', 'Red', 'Blue'],
    rating: 4.5,
    reviews: 78,
    inStock: true,
    features: ['Leather Material', 'Engraved Text', 'Adjustable', 'Sturdy Buckle']
  },
  {
    id: '7',
    name: 'Custom Pet Portrait Necklace',
    category: 'necklaces',
    price: 34.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop'
    ],
    description: 'Beautiful sterling silver necklace with your pet\'s photo engraved on a heart pendant.',
    sizes: ['16 inch', '18 inch', '20 inch'],
    colors: ['Silver', 'Gold', 'Rose Gold'],
    rating: 4.9,
    reviews: 156,
    inStock: true,
    features: ['Sterling Silver', 'Heart Pendant', 'Photo Engraving', 'Gift Box Included']
  },
  {
    id: '8',
    name: 'Pet Name Pendant Necklace',
    category: 'necklaces',
    price: 28.99,
    originalPrice: 34.99,
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop'
    ],
    description: 'Elegant necklace with custom pet name engraving on a circular pendant.',
    sizes: ['16 inch', '18 inch', '20 inch', '22 inch'],
    colors: ['Silver', 'Gold', 'Rose Gold', 'Black'],
    rating: 4.7,
    reviews: 89,
    inStock: true,
    features: ['Stainless Steel', 'Custom Engraving', 'Hypoallergenic', 'Water Resistant']
  },
  {
    id: '9',
    name: 'Paw Print Memorial Necklace',
    category: 'necklaces',
    price: 42.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop'
    ],
    description: 'Memorial necklace with actual paw print engraving and birthstone accent.',
    sizes: ['18 inch', '20 inch'],
    colors: ['Silver', 'Gold'],
    rating: 5.0,
    reviews: 67,
    inStock: true,
    features: ['925 Sterling Silver', 'Actual Paw Print', 'Birthstone Accent', 'Memorial Keepsake']
  },
  {
    id: '10',
    name: 'Custom Pet Photo Phone Case',
    category: 'phonecases',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1580522154071-c6ca47aff98c?w=400&h=400&fit=crop'
    ],
    description: 'Protective phone case with your pet\'s high-resolution photo print.',
    sizes: ['iPhone 15', 'iPhone 14', 'iPhone 13', 'Samsung Galaxy S24', 'Samsung Galaxy S23'],
    colors: ['Clear', 'Black', 'White', 'Pink'],
    rating: 4.6,
    reviews: 234,
    inStock: true,
    features: ['Drop Protection', 'HD Photo Print', 'Wireless Charging Compatible', 'Easy Installation']
  },
  {
    id: '11',
    name: 'Pet Name Engraved Phone Case',
    category: 'phonecases',
    price: 22.99,
    originalPrice: 27.99,
    image: 'https://images.unsplash.com/photo-1580522154071-c6ca47aff98c?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1580522154071-c6ca47aff98c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop'
    ],
    description: 'Sleek phone case with laser-engraved pet name and cute paw prints design.',
    sizes: ['iPhone 15', 'iPhone 14', 'iPhone 13', 'Samsung Galaxy S24', 'Samsung Galaxy S23', 'Google Pixel 8'],
    colors: ['Black', 'Navy', 'Forest Green', 'Burgundy'],
    rating: 4.8,
    reviews: 178,
    inStock: true,
    features: ['Laser Engraving', 'Shock Absorption', 'Precise Cutouts', 'Non-Slip Grip']
  },
  {
    id: '12',
    name: 'Funny Pet Quote Phone Case',
    category: 'phonecases',
    price: 19.99,
    originalPrice: 24.99,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop'
    ],
    description: 'Fun phone case with hilarious pet quotes and your pet\'s photo combination.',
    sizes: ['iPhone 15', 'iPhone 14', 'iPhone 13', 'Samsung Galaxy S24'],
    colors: ['Multi-color Print', 'Black Background', 'White Background'],
    rating: 4.4,
    reviews: 145,
    inStock: true,
    features: ['Funny Quotes', 'Custom Photo', 'Durable Print', 'Lightweight Design']
  }
];

// Shopping cart functionality
export class CartManager {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  addItem(product, customization = {}) {
    const existingItem = this.items.find(item => 
      item.id === product.id && 
      JSON.stringify(item.customization) === JSON.stringify(customization)
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        ...product,
        quantity: 1,
        customization,
        cartId: Date.now() + Math.random()
      });
    }
    
    this.saveCart();
    return this.items;
  }

  removeItem(cartId) {
    this.items = this.items.filter(item => item.cartId !== cartId);
    this.saveCart();
    return this.items;
  }

  updateQuantity(cartId, quantity) {
    const item = this.items.find(item => item.cartId === cartId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        return this.removeItem(cartId);
      }
    }
    this.saveCart();
    return this.items;
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    return this.items;
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }
}

export const cartManager = new CartManager();