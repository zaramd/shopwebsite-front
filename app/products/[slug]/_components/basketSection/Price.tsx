"use client";

import { useProductContext } from "@/services/context/ProductContext";

const Price = () => {
  const { selectedProductItem } = useProductContext();
  return (
    <div className="grid gap-2.5 items-center justify-end">
      {!!selectedProductItem.has_discount && (
        <span className="font-medium text-sm leading-[68%] text-stroke line-through decoration-2 decoration-main-primary">
          {selectedProductItem.price_prettified}
        </span>
      )}
      <span className="font-medium text-xl leading-[68%] tracking-[0.01rem] text-gray-700">
        {selectedProductItem.discounted_prettified}
      </span>
    </div>
  );
};

export default Price;
