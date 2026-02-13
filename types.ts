
export interface Product {
  id: number;
  name: { en: string; ar: string };
  price: number;
  image: string;
  category: string;
  description: { en: string; ar: string };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  timestamp: number;
  status: 'pending' | 'shipped' | 'delivered';
  invoiceHtml?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: number;
  replied: boolean;
}

export type Language = 'en' | 'ar';

export type Page = 'home' | 'shop' | 'about' | 'contact' | 'checkout' | 'supplier';
