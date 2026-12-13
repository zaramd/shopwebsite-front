"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import NavigateBtn from "@/components/btn/NavigateBtn";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import BagIcon from "@/components/icons/BagIcon";
import AddToCartBtn from "@/components/pages/cart/AddToCartBtn";
import { setCartTokenApi } from "@/services/api/cart/CartApi";
import { useCartContext } from "@/services/context/CartContext";
import { useProductContext } from "@/services/context/ProductContext";
import { useEffect, useTransition } from "react";

const CartBtn = () => {
  const { selectedProductItem } = useProductContext();
  const { carts, addToCart } = useCartContext();
  const cart = carts.find((cart) => cart.item.id == selectedProductItem.id);
  const [isPending, startTransition] = useTransition();
  const maxAllowedQty = Math.min(
    selectedProductItem.max_cart_qty,
    selectedProductItem.stock,
  );
  const addBtnIsDisabled = (cart?.qty ?? 0) >= maxAllowedQty;

  useEffect(() => {
    setCartTokenApi();
  }, []);

  const handleAddToCart = (qty: number) => {
    startTransition(() => {
      addToCart({
        product_item_id: selectedProductItem.id,
        qty,
      });
    });
  };
  if (!selectedProductItem.stock)
    return <div> stock:{selectedProductItem.stock}</div>;
  if (!cart && selectedProductItem.stock)
    return (
      <ActionBtn
        onAction={() => handleAddToCart(1)}
        label="Add to cart"
        icon={<AddSquareIcon />}
        isLoading={isPending}
        disabled={addBtnIsDisabled}
      />
    );
  if (cart)
    return (
      <div className="flex items-centr justify-between">
        <div className="hidden md:block">
          <NavigateBtn href="/cart" label="View Cart" icon={<BagIcon />} />
        </div>
        <AddToCartBtn cart={cart} bg="bg-white" />
      </div>
    );
};

export default CartBtn;
