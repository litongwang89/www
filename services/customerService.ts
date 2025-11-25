import { Customer, CustomerFormData } from '../types';

/**
 * NOTE: In a real Next.js/Supabase app, you would use the Supabase JS client here.
 * For this demo environment, we use localStorage to simulate a database so the app is fully functional immediately.
 */

const STORAGE_KEY = 'crm_customers_db';

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const customerService = {
  async getAll(): Promise<Customer[]> {
    await delay(300); // Simulate API latency
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    try {
      const customers: Customer[] = JSON.parse(data);
      // Sort by createdAt desc default
      return customers.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (e) {
      console.error("Data corruption", e);
      return [];
    }
  },

  async create(formData: CustomerFormData): Promise<Customer> {
    await delay(500); // Simulate saving delay
    
    const newCustomer: Customer = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...formData,
    };

    const currentData = localStorage.getItem(STORAGE_KEY);
    const customers: Customer[] = currentData ? JSON.parse(currentData) : [];
    
    const updatedCustomers = [newCustomer, ...customers];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCustomers));
    
    return newCustomer;
  },

  async search(query: string): Promise<Customer[]> {
    await delay(200);
    const all = await this.getAll();
    if (!query) return all;
    
    const lowerQ = query.toLowerCase();
    return all.filter(c => 
      c.name.toLowerCase().includes(lowerQ) || 
      c.phone.includes(lowerQ) ||
      c.orderId.toLowerCase().includes(lowerQ)
    );
  }
};