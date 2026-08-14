import api from "./base";
import type { Category, CategoryResponse } from "../types/category";

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await api.get<CategoryResponse>("/categories/dishesCategories");

  if (!data.success) {
    throw new Error("Failed to fetch categories");
  }

  return data.res;
};