import type { Product, Company, Order, CartItem } from '../types';
import { storage } from './storageService';

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return storage.getProducts();
  },

  getProductById: async (id: string): Promise<Product | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const products = storage.getProducts();
    return products.find(p => p.id === id) || null;
  },

  getFeaturedProducts: async (): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const products = storage.getProducts();
    return products.filter(p => p.featured);
  },

  createProduct: async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveProduct(newProduct);
    return newProduct;
  },

  updateProduct: async (id: string, updates: Partial<Product>): Promise<Product> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const products = storage.getProducts();
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      throw new Error('Product not found');
    }
    
    const updatedProduct = {
      ...products[productIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveProduct(updatedProduct);
    return updatedProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    storage.deleteProduct(id);
  },
};

export const companyService = {
  getCompanyInfo: async (): Promise<Company | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return storage.getCompany();
  },

  updateCompanyInfo: async (updates: Partial<Company>): Promise<Company> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const company = storage.getCompany();
    if (!company) {
      throw new Error('Company not found');
    }
    
    const updatedCompany = {
      ...company,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveCompany(updatedCompany);
    return updatedCompany;
  },
};

export const orderService = {
  createOrder: async (userId: string, cartItems: CartItem[]): Promise<Order> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    const orderItems = cartItems.map(item => ({
      productId: item.product.id,
      quantity: item.quantity,
      price: item.product.price,
      product: item.product,
    }));
    
    const newOrder: Order = {
      id: Date.now().toString(),
      userId,
      items: orderItems,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    storage.saveOrder(newOrder);
    return newOrder;
  },

  getUserOrders: async (userId: string): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const orders = storage.getOrders();
    return orders.filter(order => order.userId === userId);
  },

  getAllOrders: async (): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return storage.getOrders();
  },

  updateOrderStatus: async (orderId: string, status: Order['status']): Promise<Order> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const orders = storage.getOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
      throw new Error('Order not found');
    }
    
    const updatedOrder = {
      ...orders[orderIndex],
      status,
      updatedAt: new Date().toISOString(),
    };
    
    // Save back to storage
    const updatedOrders = [...orders];
    updatedOrders[orderIndex] = updatedOrder;
    localStorage.setItem('saas_orders', JSON.stringify(updatedOrders));
    
    return updatedOrder;
  },
};

export const messageService = {
  getMessageCount: async (): Promise<number> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return storage.getMessageCount();
  },

  setMessageCount: async (count: number): Promise<number> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    storage.setMessageCount(count);
    return count;
  },

  incrementMessages: async (amount: number): Promise<number> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const current = storage.getMessageCount();
    const next = current + amount;
    storage.setMessageCount(next);
    return next;
  },
};

export const chatbotService = {
  getEnabled: async (): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return storage.getChatbotEnabled();
  },

  setEnabled: async (enabled: boolean): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    storage.setChatbotEnabled(enabled);
    return enabled;
  },
};