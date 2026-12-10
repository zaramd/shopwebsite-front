"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { addToCartApi, getCartsApi } from "../api/cart/CartApi";
import { showApiErrors } from "../api/showApiErrors";

type CartContextType = {
  carts: CartInterface[];
  checkout: CheckoutInterface | null;
  addToCart: (data: AddToCartDataInterface) => Promise<boolean>;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [carts, setCarts] = useState<CartInterface[]>([]);
  const [checkout, setcheckout] = useState<CheckoutInterface | null>(null);

  useEffect(() => {
    getCarts();
  }, []);

  const getCarts = async () => {
    const response = await getCartsApi();
    if (response.success) {
      setCarts(response.data.carts);
      setcheckout(response.data.checkout);
    }
  };

  const addToCart = async (data: AddToCartDataInterface) => {
    const response = await addToCartApi(data);
    if (response.success) {
      setCarts(response.data.carts);
      setcheckout(response.data.checkout);
      return true;
    }
    showApiErrors(response);
    return false;
  };

  return (
    <CartContext.Provider value={{ addToCart, carts, checkout }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const cartContext = useContext(CartContext);
  if (!cartContext)
    throw new Error("useCartContext must be used in CartProvider");
  return cartContext;
}
