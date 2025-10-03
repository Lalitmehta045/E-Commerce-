export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
  rating: number;
  brand?: string;
  source?: 'local' | 'dummyjson' | 'fakestore' | 'amazon';
}

export interface CartItem extends Product {
  quantity: number;
}
