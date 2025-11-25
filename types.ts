export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  orderId: string;
  productName: string;
  notes: string;
  createdAt: string; // ISO string
}

export interface CustomerFormData {
  name: string;
  phone: string;
  address: string;
  orderId: string;
  productName: string;
  notes: string;
}

export type SortOrder = 'desc' | 'asc';