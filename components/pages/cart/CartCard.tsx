import AddSquareIcon from "@/components/icons/AddSquareIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import Image from "next/image";
import React from "react";

const CartCard = () => {
  return (
    <div className="grid gap-5 py-5 border-b-2 border-gray">
      {/* INFORMATION PART  */}
      <div className="flex gap-5 items-center justify-between">
        <Image src="/images/image.png" width={106} height={127} alt="mobile" />
        <div className="grid gap-5">
          <span
            className="font-medium text-sm leading-[190%] text-text-black truncate"
            title="  Xiaomi 11T Pro 5G Mobile Phone – 256GB Storage, 8GB RAM Xiaomi 11T Pro 5G Mobile Phone – 256GB Storage, 8GB RAM"
          >
            Xiaomi 11T Pro 5G Mobile Phone – 256GB Storage, 8GB RAM Xiaomi 11T
            Pro 5G Mobile Phone – 256GB Storage, 8GB RAM
          </span>
          <div className="flex gap-2.5 items-center">
            {/* COLOR PART  */}
            <div className="rounded-[10px] border-2 w-8.25 h-8.25 border-body overflow-hidden">
              <Image
                src="/images/image.png"
                width={33}
                height={33}
                alt="mobile"
              />
            </div>
            <span className="font-normal text-xs leading-[191%] text-stroke">
              Celestial Blue
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        {/* ADD BTN  */}
        <div className="flex gap-3 items-center justify-between py-2 px-2.25 rounded-lg bg-body">
          <button type="button" className="text-main-trinity">
            <AddSquareIcon />
          </button>
          <span className="font-extrabold text-[22px] leading-[170%] tracking-[0.01em]">
            1
          </span>
          <button type="button" className="text-red">
            <TrashIcon />
          </button>
        </div>
        <div className="grid gap-2.5">
          <span className="font-medium text-xs text-stroke leading-[170%] tracking-[0.01em] line-through">
            $1,000
          </span>
          <span className="text-left font-medium text-xl leading-[170%] tracking-[0.1]">
            $999
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
