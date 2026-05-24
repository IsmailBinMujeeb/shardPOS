import type { ProductData } from "../commercn/product-cards/product-card-01";

export type CartItem = {
  id: number;
  title: string;
  price: string;
  variant: string;
  size: string;
  quantity: number;
  image: string;
  in_stock: boolean;
};

export type Cart = {
  product: ProductData;
  quantity: number;
  totalPrice: number;
};
