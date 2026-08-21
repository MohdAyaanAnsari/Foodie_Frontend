export interface AddToCartPayload {
  user_id: number;
  dish_id: number;
  quantity: number;
}

export interface CartItem {
  id: number;
  cart_id: number;
  dish_id: number;
  name: string;
  image_url: string;
  quantity: number;
  unit_price: number;
}

export interface AddToCartResponse {
  success: boolean;
  message: string;
  data: CartItem[];
}