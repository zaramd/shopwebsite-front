"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import NavigateBtn from "@/components/btn/NavigateBtn";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import BagIcon from "@/components/icons/BagIcon";
import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import TrashIcon from "@/components/icons/TrashIcon";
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
        <div className="relative flex items-center justify-between gap-5 py-1 px-2.25 rounded-lg bg-body md:bg-white">
          {isPending && <LoadingSpinIcon className="text-gray-400" size={30} />}

          <button
            disabled={isPending}
            onClick={() => handleAddToCart(cart.qty - 1)}
            className="text-red transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
          >
            {cart.qty == 1 ? (
              <span className="text-red">
                <TrashIcon />
              </span>
            ) : (
              <span className="text-main-trinity">
                <OutlineMinusSquare />
              </span>
            )}
          </button>

          <span className="font-extrabold text-[22px] leading-[170%] tracking-widest">
            {cart.qty}
          </span>
          <button
            disabled={addBtnIsDisabled || isPending}
            onClick={() => handleAddToCart(cart.qty + 1)}
            className="text-main-trinity transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
          >
            <AddSquareIcon />
          </button>
        </div>
      </div>
    );
};

export default CartBtn;
