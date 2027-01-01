export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  image: string;
  description: string;
  featured: boolean;
  // Selling price in rupees. Leave out for "Price on request".
  // Prices can also be kept in src/data/prices.ts.
  price?: number;
}
