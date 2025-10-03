// API service for fetching external products
const DUMMYJSON_BASE_URL = 'https://dummyjson.com';
const FAKESTORE_BASE_URL = 'https://fakestoreapi.com';

export interface ExternalProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail?: string;
  image?: string;
  category: string;
  rating: {
    rate: number;
    count?: number;
  };
  brand?: string;
  stock?: number;
}

// Removed Amazon/RapidAPI interfaces

// DummyJSON API calls
export const dummyJsonAPI = {
  // Get all products with pagination
  getAllProducts: async (limit = 30, skip = 0): Promise<{products: ExternalProduct[], total: number}> => {
    try {
      const response = await fetch(`${DUMMYJSON_BASE_URL}/products?limit=${limit}&skip=${skip}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching DummyJSON products:', error);
      return { products: [], total: 0 };
    }
  },

  // Get products by category
  getProductsByCategory: async (category: string): Promise<{products: ExternalProduct[], total: number}> => {
    try {
      const response = await fetch(`${DUMMYJSON_BASE_URL}/products/category/${category}`);
      if (!response.ok) throw new Error('Failed to fetch products by category');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products by category:', error);
      return { products: [], total: 0 };
    }
  },

  // Search products
  searchProducts: async (query: string): Promise<{products: ExternalProduct[], total: number}> => {
    try {
      const response = await fetch(`${DUMMYJSON_BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Failed to search products');
      return await response.json();
    } catch (error) {
      console.error('Error searching products:', error);
      return { products: [], total: 0 };
    }
  },

  // Get all categories
  getCategories: async (): Promise<string[]> => {
    try {
      const response = await fetch(`${DUMMYJSON_BASE_URL}/products/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }
};

// FakeStore API calls
export const fakeStoreAPI = {
  // Get all products
  getAllProducts: async (): Promise<ExternalProduct[]> => {
    try {
      const response = await fetch(`${FAKESTORE_BASE_URL}/products`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching FakeStore products:', error);
      return [];
    }
  },

  // Get products by category
  getProductsByCategory: async (category: string): Promise<ExternalProduct[]> => {
    try {
      const response = await fetch(`${FAKESTORE_BASE_URL}/products/category/${category}`);
      if (!response.ok) throw new Error('Failed to fetch products by category');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products by category:', error);
      return [];
    }
  },

  // Get all categories
  getCategories: async (): Promise<string[]> => {
    try {
      const response = await fetch(`${FAKESTORE_BASE_URL}/products/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }
};

// Removed Amazon/RapidAPI API calls

// Utility function to convert external product to our Product interface
export const convertExternalProduct = (product: ExternalProduct, source: 'dummyjson' | 'fakestore') => {
  // Filter to only include tech products matching your categories
  const title = product.title.toLowerCase();
  const category = product.category.toLowerCase();
  
  // Check if product matches your tech categories
  let mappedCategory = '';
  if (title.includes('laptop') || title.includes('computer') || category.includes('laptop')) mappedCategory = 'Computers';
  else if (title.includes('phone') || title.includes('mobile') || title.includes('smartphone') || category.includes('smartphone')) mappedCategory = 'Mobile';
  else if (title.includes('headphone') || title.includes('headset') || category.includes('audio')) mappedCategory = 'Audio';
  else if (title.includes('earbuds') || title.includes('earphone')) mappedCategory = 'Audio';
  else if (title.includes('camera') || category.includes('camera')) mappedCategory = 'Photography';
  else if (title.includes('watch') || title.includes('smartwatch') || category.includes('watch')) mappedCategory = 'Wearables';
  else if (category.includes('electronics') && (title.includes('speaker') || title.includes('audio'))) mappedCategory = 'Audio';
  else return null; // Filter out non-tech products
  
  return {
    id: `${source}-${product.id}`,
    name: product.title,
    description: product.description,
    price: product.price,
    image: source === 'dummyjson' ? product.thumbnail || '' : product.image || '',
    category: mappedCategory,
    inStock: source === 'dummyjson' ? (product.stock || 0) > 0 : true,
    rating: typeof product.rating === 'number' ? product.rating : product.rating.rate,
    brand: product.brand,
    source: source
  };
};

// Removed Amazon conversion utilities
