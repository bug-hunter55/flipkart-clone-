export interface Product {
  _id?: string;
  id?: string;

  title: string;

  price: number | string; 
  image?: string;

  category?: string;

  rating?: number;

  description?: string;

  brand?: string;
  color?: string;
  model?: string;

  specifications?: string[];
}