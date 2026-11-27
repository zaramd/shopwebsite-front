"use client";
import { useProductContext } from "@/services/context/ProductContext";

const Guarantee = () => {
  const { selectedProductItem } = useProductContext();
  return (
    <span className="font-medium text-sm leading-[102%] text-text-black">
      {selectedProductItem?.guarantee}
    </span>
  );
};

export default Guarantee;
