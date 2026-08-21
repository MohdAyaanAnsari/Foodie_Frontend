import api from "./base";
import type { AddToCartPayload, AddToCartResponse } from "../types/cart";


export const addToCart = async (
  payload: AddToCartPayload
): Promise<AddToCartResponse> => {
  const response = await api.post<AddToCartResponse>(
    "/carts/add",
    payload
  );

  return response.data;
};