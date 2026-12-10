"use client";
import { createContext, ReactNode, useContext, useState } from "react";
import { MediaInterface } from "../types";
import { useFrontQueryUpdate } from "../hooks/clientHooks";

type ProductItemContextType = {
  id: number;
  guarantee: string;
  special_info: { name: string; to_expire_in_timestamp: number };
  media: MediaInterface;
  has_discount: boolean;
  price_prettified: string;
  discounted_prettified: string;
  max_cart_qty: number;
  stock: number;
};

type ProductContextValue = {
  selectedProductItem: ProductItemContextType;
  selectProductItem: (productItemId: number) => void;
};

const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductProvider({
  productItems,
  initialItemId,
  children,
}: {
  productItems: ProductItemContextType[];
  initialItemId: number;
  children: ReactNode;
}) {
  const setFrontQuery = useFrontQueryUpdate();
  const [selectedItemId, setSelectedItemId] = useState(initialItemId);
  const selectedProductItem =
    productItems.find((p) => p.id === selectedItemId) ?? productItems[0];

  const selectProductItem = (productItemId: number) => {
    setSelectedItemId(productItemId);
    setFrontQuery({ color: productItemId });
  };

  return (
    <ProductContext.Provider value={{ selectedProductItem, selectProductItem }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProductContext() {
  const productContext = useContext(ProductContext);
  if (!productContext)
    throw new Error("useProductContext must be used in productProvider");
  return productContext;
}
