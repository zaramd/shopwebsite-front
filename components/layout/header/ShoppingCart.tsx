"use client";
import NavigateBtn from "@/components/btn/NavigateBtn";
import ShoppingCartIcon from "@/components/icons/ShoppingCartIcon";
import TickSquareIcon from "@/components/icons/TickSquareIcon";
import CartCard from "@/components/pages/cart/CartCard";
import { useCartContext } from "@/services/context/CartContext";
import Link from "next/link";

const ShoppingCart = () => {
  const { carts, checkout } = useCartContext();
  
  return (
    <div className="group relative flex items-center">
      <Link href="/cart" type="button" className="relative pl-10">
        <ShoppingCartIcon />
        {!!checkout?.total_items_count && checkout?.total_items_count > 0 && (
          <span
            className="absolute bottom-0 right-0 translate-y-[20%] translate-x-[20%] bg-alert-red rounded-xs font-semibold text-[8px] 
              leading-[190%] text-white px-1 border border-white overflow-hidden"
          >
            {checkout?.total_items_count}
          </span>
        )}
      </Link>
      <div className="absolute top-5.25 right-0 z-12 w-108 pt-7 opacity-0 invisible transition-all duration-1000 group-hover:opacity-100 group-hover:visible">
        <div className="w-105 rounded-b-lg border-b-2 border-x-2 bg-white border-main-primary shadow-[0_5px_20px_0px_#00000080] overflow-hidden">
          <div className="grid content-start h-140 px-5 overflow-y-scroll">
            {carts.map((cart, i) => {
              const isLast = carts.length - 1 === i;
              return <CartCard key={cart.id} cart={cart} isLast={isLast} />;
            })}
          </div>
          {!!carts.length && (
            <div className="flex items-center justify-between py-3.75 px-5 bg-body">
              <div className="grid gap-2.5">
                <span className="font-normal text-xs leading-[191%] text-stroke">
                  Total amount:
                </span>
                <span className="text-left font-medium text-xl leading-[170%] tracking-[0.1]">
                  ${checkout?.total_payable_prettified}
                </span>
              </div>
              <div>
                <NavigateBtn
                  href="/cart"
                  label="Record Purchase"
                  icon={<TickSquareIcon />}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
