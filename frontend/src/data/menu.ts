import type { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
    // Starters - Veg
    {
        id: 's1',
        name: 'Paneer Tikka',
        price: 280,
        category: 'Starters',
        type: 'veg',
        description: 'Marinated cottage cheese grilled in tandoor',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 's3',
        name: 'Veg Spring Rolls',
        price: 180,
        category: 'Starters',
        type: 'veg',
        description: 'Crispy rolls with mixed vegetables',
        image: 'https://images.unsplash.com/photo-1544025162-d76690b67f11?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 's6',
        name: 'Hara Bhara Kebab',
        price: 220,
        category: 'Starters',
        type: 'veg',
        description: 'Spinach and green pea patties',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60'
    },

    // Starters - Non-Veg
    {
        id: 's2',
        name: 'Chicken 65',
        price: 320,
        category: 'Starters',
        type: 'non-veg',
        description: 'Spicy deep-fried chicken bites',
        image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 's4',
        name: 'Fish Fry',
        price: 350,
        category: 'Starters',
        type: 'non-veg',
        description: 'Masala fried fish fillets',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 's5',
        name: 'Chilli Chicken',
        price: 310,
        category: 'Starters',
        type: 'non-veg',
        description: 'Stir-fried chicken in spicy soya sauce',
        image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2c57?w=500&auto=format&fit=crop&q=60'
    },

    // Main Course
    {
        id: 'm1',
        name: 'Butter Chicken',
        price: 380,
        category: 'Main Course',
        type: 'non-veg',
        description: 'Creamy tomato-based chicken curry',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'm2',
        name: 'Paneer Butter Masala',
        price: 320,
        category: 'Main Course',
        type: 'veg',
        description: 'Cottage cheese in rich tomato gravy',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'm3',
        name: 'Dal Makhani',
        price: 260,
        category: 'Main Course',
        type: 'veg',
        description: 'Slow-cooked black lentils in cream',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'm4',
        name: 'Mutton Rogan Josh',
        price: 450,
        category: 'Main Course',
        type: 'non-veg',
        description: 'Kashmiri style mutton curry',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'm5',
        name: 'Kadai Paneer',
        price: 300,
        category: 'Main Course',
        type: 'veg',
        description: 'Paneer with bell peppers in kadai masala',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'm6',
        name: 'Veg Kofta',
        price: 280,
        category: 'Main Course',
        type: 'veg',
        description: 'Vegetable dumplings in cashew gravy',
        image: 'https://images.unsplash.com/photo-1567188040706-fb8d89540742?w=500&auto=format&fit=crop&q=60'
    },

    // Breads
    { id: 'b1', name: 'Butter Naan', price: 60, category: 'Breads', type: 'veg', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&auto=format&fit=crop&q=60' },
    { id: 'b2', name: 'Garlic Naan', price: 70, category: 'Breads', type: 'veg', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&auto=format&fit=crop&q=60' },
    { id: 'b3', name: 'Tandoori Roti', price: 40, category: 'Breads', type: 'veg', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&auto=format&fit=crop&q=60' },
    { id: 'b4', name: 'Laccha Paratha', price: 60, category: 'Breads', type: 'veg', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&auto=format&fit=crop&q=60' },

    // Rice & Biryani
    {
        id: 'r1',
        name: 'Chicken Biryani',
        price: 350,
        category: 'Rice & Biryani',
        type: 'non-veg',
        description: 'Fragrant rice with spiced chicken',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60'
    },
    {
        id: 'r2',
        name: 'Veg Biryani',
        price: 280,
        category: 'Rice & Biryani',
        type: 'veg',
        description: 'Aromatic rice with seasonal vegetables',
        image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=500&auto=format&fit=crop&q=60'
    },
    { id: 'r3', name: 'Jeera Rice', price: 180, category: 'Rice & Biryani', type: 'veg', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=60' },

    // Beverages
    { id: 'bv1', name: 'Fresh Lime Soda', price: 90, category: 'Beverages', type: 'veg', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60' },
    { id: 'bv2', name: 'Masala Chai', price: 40, category: 'Beverages', type: 'veg', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60' },
    { id: 'bv3', name: 'Cold Coffee', price: 150, category: 'Beverages', type: 'veg', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&auto=format&fit=crop&q=60' },

    // Desserts
    { id: 'd1', name: 'Gulab Jamun', price: 120, category: 'Desserts', type: 'veg', image: 'https://images.unsplash.com/photo-1589119908634-b8ec178cd6b7?w=500&auto=format&fit=crop&q=60' },
    { id: 'd2', name: 'Vanilla Ice Cream', price: 100, category: 'Desserts', type: 'veg', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&auto=format&fit=crop&q=60' },
];

export const CATEGORIES = ['Starters', 'Main Course', 'Breads', 'Rice & Biryani', 'Beverages', 'Desserts'] as const;
