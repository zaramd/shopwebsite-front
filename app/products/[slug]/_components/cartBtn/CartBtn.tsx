"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import NavigateBtn from "@/components/btn/NavigateBtn";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import BagIcon from "@/components/icons/BagIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import TrashIcon from "@/components/icons/TrashIcon";
import { useState } from "react";
{
  /* TODO: mach diese Teil nach login Teil */
}

const CartBtn = () => {
  const [productCount, setProdductCount] = useState(0);
  if (productCount == 0)
    return (
      <ActionBtn
        onAction={() => setProdductCount(1)}
        label="Add to cart"
        icon={<AddSquareIcon />}
      />
    );
  else
    return (
      <div className="flex items-centr justify-between">
        <div className="hidden md:block">
          <NavigateBtn href="/cart" label="View Cart" icon={<BagIcon />} />
        </div>
        <div className="flex items-center justify-between gap-5 py-2 px-2.25 rounded-lg bg-body md:bg-white">
          {productCount == 1 ? (
            <button onClick={() => setProdductCount(0)} className="text-red">
              <TrashIcon />
            </button>
          ) : (
            <button className="text-main-trinity">
              <OutlineMinusSquare />
            </button>
          )}
          <span className="font-extrabold text-[22px] leading-[170%] tracking-widest">
            {productCount}
          </span>
          <button
            disabled={true}
            className="text-main-trinity transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
          >
            <AddSquareIcon />
          </button>
        </div>
      </div>
    );
};

export default CartBtn;
