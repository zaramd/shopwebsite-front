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
import {
  AddToCartDataInterface,
  CartInterface,
  CheckoutInterface,
} from "../types/CartInterface";

type CartContextType = {
  isPending: boolean;
  carts: CartInterface[];
  checkout: CheckoutInterface | null;
  addToCart: (data: AddToCartDataInterface) => Promise<boolean>;
  emptyCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [carts, setCarts] = useState<CartInterface[]>([]);
  const [isPending, setIsLoading] = useState<boolean>(true);
  const [checkout, setCheckout] = useState<CheckoutInterface | null>(null);

  useEffect(() => {
    getCarts();
  }, []);

  const applyCartResponse = (data: {
    carts: CartInterface[];
    checkout: CheckoutInterface;
  }) => {
    setCarts(data.carts);
    setCheckout(data.checkout);
  };
  const emptyCart = () => {
    setCarts([]);
    setCheckout(null);
  };
  const getCarts = async () => {
    setIsLoading(true);
    const response = await getCartsApi();
    if (response.success) {
      applyCartResponse(response.data);
    }
    setIsLoading(false);
  };

  const addToCart = async (data: AddToCartDataInterface) => {
    try {
      const response = await addToCartApi(data);
      if (response.success) {
        applyCartResponse(response.data);
        return true;
      }
      showApiErrors(response);
      return false;
    } catch {
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{ emptyCart, addToCart, carts, checkout, isPending }}
    >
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
