export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
}

export interface Booking {
  id?: number;
  name: string;
  phone: string;
  date: string;
  service_id: number;
  created_at?: string;
  updated_at?: string;
}