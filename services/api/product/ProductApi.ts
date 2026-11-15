import { GetProductApiInterface } from "@/services/types/ProductInterface";
import { api } from "../config";

const prefix = "/products";

export const getProductApi = async (slug: string) => {
  const response = await api.get<GetProductApiInterface>(`${prefix}/${slug}`, {
    next: { revalidate: 300, tags: ["product"] },
  });
  return response.data;
};
