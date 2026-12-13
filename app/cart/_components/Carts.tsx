"use client";
import { useCartContext } from "@/services/context/CartContext";
import CartCard from "./CartCard";

const Carts = () => {
  const { carts, isPending } = useCartContext();
  if (isPending) return <div>loading...</div>;
  if (!isPending && carts.length === 0) return <div>no data</div>;

  return carts.map((cart) => <CartCard key={cart.id} cart={cart} />);
};

export default Carts;
