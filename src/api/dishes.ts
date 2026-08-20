import api from "./base";
import type { Dishes } from "../types/dishes";

export const getIndianDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/Indiandishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Indian Dishes");
  }

  // console.log("Indian Dishes:", response.data.data);

  return response.data.data;
};

export const getItalianDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/Italiandishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Italian Dishes");
  }

  // console.log("Italian Dishes:", response.data.data);

  return response.data.data;
};

export const getMexicanDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/MexicanDishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Mexican Dishes");
  }

  // console.log("Mexican Dishes:", response.data.data);

  return response.data.data;
};

export const getChineseDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/ChineseDishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Chinese Dishes");
  }

  // console.log("Chinese Dishes:", response.data.data);

  return response.data.data;
};

export const getJapaneseDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/JapaneseDishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Japanese Dishes");
  }

  // console.log("Japanese Dishes:", response.data.data);

  return response.data.data;
};

export const getKoreanDishes = async (): Promise<Dishes[]> => {
  const response = await api.get("/dishes/KoreanDishes");

  if (!response.data.success) {
    throw new Error("Failed to fetch Korean Dishes");
  }

  // console.log("Korean Dishes:", response.data.data);

  return response.data.data;
};