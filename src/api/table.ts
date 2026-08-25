import api from "./base";
import type {
  SearchTablePayload,
  SearchTableResponse,
} from "../types/table";

export const searchAvailableTables = async (
  payload: SearchTablePayload
) => {
  const { data } = await api.post<SearchTableResponse>(
    "/tables/available",
    payload
  );

  return data;
};