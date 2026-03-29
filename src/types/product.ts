export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  category: string;
  image: string;
  rating: number;
  stock: number;
  description: string;
  isNew?: boolean;
}
