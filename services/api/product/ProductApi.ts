import {
  GetProductApiInterface,
  GetProductCommentsApiInterface,
  GetProductQuestionsApiInterface,
  GetProductSidebarApiInterface,
  GetProductsSliderApiInterface,
} from "@/services/types/ProductInterface";
import { api, authApi } from "../config";

const prefix = "/products";

export const getProductApi = async (slug: string) => {
  const response = await authApi.get<GetProductApiInterface>(
    `${prefix}/${slug}`,
    {
      next: { revalidate: 300, tags: [`product-${slug}`] },
    },
  );
  return response.data;
};

export const getSidebarsApi = async (productId: number) => {
  const response = await api.get<GetProductSidebarApiInterface>(
    `${prefix}/${productId}/sidebars`,
    {
      next: { revalidate: 300, tags: [`product-${productId}-sidebars`] },
    },
  );
  return response.data;
};

export const getProductRelativesApi = async (productId: number) => {
  const response = await api.get<GetProductsSliderApiInterface>(
    `${prefix}/${productId}/relatives`,
    {
      next: { revalidate: 300, tags: [`product-${productId}-relatives`] },
    },
  );
  return response.data;
};

export const getProductArticlesApi = async (productId: number) => {
  const response = await api.get<GetProductSidebarApiInterface>(
    `${prefix}/${productId}/articles`,
    {
      next: { revalidate: 300, tags: [`product-${productId}-articles`] },
    },
  );
  return response.data;
};

export const getProductCommentsApi = async (
  productId: number,
  page: number,
) => {
  const response = await api.get<GetProductCommentsApiInterface>(
    `${prefix}/${productId}/comments`,
    {
      next: { revalidate: 300, tags: [`product-${productId}-comments`] },
      params: { page, per_page: 50 },
    },
  );
  return response;
};

export const getProductquestionsApi = async (
  productId: number,
  page: number,
) => {
  const response = await api.get<GetProductQuestionsApiInterface>(
    `${prefix}/${productId}/questions`,
    {
      next: { revalidate: 300, tags: [`product-${productId}-questions`] },
      params: { page, per_page: 50 },
    },
  );
  return response;
};


