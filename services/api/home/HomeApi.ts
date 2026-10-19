import { HomeInterface } from "@/services/types/HomeInterface";
import { api } from "../config";

const prefix = "/home";

export const getHomeApi = async () => {
  const response = await api.get<HomeInterface>(`${prefix}`, {
    next: { revalidate: 300, tags: ["home"] },
  });

  return response.data;
};
