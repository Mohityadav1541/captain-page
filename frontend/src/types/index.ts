export type Category = 'Starters' | 'Main Course' | 'Breads' | 'Rice & Biryani' | 'Beverages' | 'Desserts';

export interface MenuItem {
    id: string;
    name: string;
    price: number;
    category: Category;
    type: 'veg' | 'non-veg';
    description?: string;
    image?: string;
}

export type TableStatus = 'empty' | 'running' | 'billed';

export interface Table {
    id: number; // 1, 2, 3...
    status: TableStatus;
}

export interface OrderItem extends MenuItem {
    quantity: number;
}

export interface Order {
    tableId: number;
    items: OrderItem[];
    status: 'pending' | 'sent' | 'billed';
    timestamp: number;
}
