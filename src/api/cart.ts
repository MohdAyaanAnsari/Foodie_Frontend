import api from "./base";
import type { AddToCartPayload, AddToCartResponse, CartResponse } from "../types/cart";


export const addToCart = async (
  payload: AddToCartPayload
): Promise<AddToCartResponse> => {
  const response = await api.post<AddToCartResponse>(
    "/carts/add",
    payload
  );

  return response.data;
};



export const getCart = async (
    userId: number
): Promise<CartResponse> => {
    const response = await api.get<CartResponse>(
        `/carts/${userId}`
    );

    return response.data;
};