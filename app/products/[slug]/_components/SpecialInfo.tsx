"use client";
import CountDown from "@/components/CountDown";
import { useProductContext } from "@/services/context/ProductContext";

const SpecialInfo = () => {
  const { selectedProductItem } = useProductContext();
  return (
    <div className="flex justify-center min-w-3 min-h-13.5 px-2 md:px-5 md:justify-between">
      {selectedProductItem?.special_info?.to_expire_in_timestamp && (
        <div className="flex items-center justify-center gap-2.5 p-5 rounded-b-[10px] bg-main-trinity text-text-white">
          <span className="font-medium text-lg leading-[49%]">
            {selectedProductItem.special_info.name}
          </span>
          <CountDown
            className="font-medium text-md leading-[79%] tracking-[0.01em]"
            targetDate={
              selectedProductItem.special_info.to_expire_in_timestamp * 1000
            }
          />
        </div>
      )}
    </div>
  );
};

export default SpecialInfo;
