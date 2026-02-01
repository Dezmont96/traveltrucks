import axios from "axios";
import { Camper, FetchCampersParams } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

const api = axios.create({
  baseURL: API_URL,
});

export const fetchCampers = async (
  params: FetchCampersParams
): Promise<Camper[]> => {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) =>
        value !== "" &&
        value !== false &&
        value !== undefined &&
        value !== null
    )
  );

  const response = await api.get("", { params: cleanParams });
  const data = response.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;

  return [];
};

export const fetchCamperById = async (id: string): Promise<Camper> => {
  const response = await api.get<Camper>(`/${id}`);
  return response.data;
};