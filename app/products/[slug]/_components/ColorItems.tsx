"use client";
import TickIcon from "@/components/icons/TickIcon";
import { useProductContext } from "@/services/context/ProductContext";
import { ProductItemInterface } from "@/services/types/ProductInterface";
import Image from "next/image";

interface PropsInterface {
  productItems: ProductItemInterface[];
  ProductName: string;
}
const ColorItems = ({ productItems, ProductName }: PropsInterface) => {
  const { selectProductItem, selectedProductItem } = useProductContext();

  return (
    <div className="flex gap-2.5 items-center flex-wrap py-1.5">
      {productItems.map((productItem) => (
        <button
          key={productItem.id}
          onClick={() => selectProductItem(productItem.id)}
          className={`relative w-8.5 h-8.5 rounded-[10px] border-2 overflow-hidden
                    ${productItem.id == selectedProductItem.id ? "border-main-secondary" : " border-body "}`}
        >
          {productItem.id == selectedProductItem.id && (
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-text-white">
              <TickIcon />
            </span>
          )}
          <Image
            src={productItem.color.media.icon.file}
            width={34}
            height={34}
            alt={`${ProductName} ${productItem.color.media.icon.name}`}
            className="w-full h-auto object-contain"
          />
        </button>
      ))}
    </div>
  );
};

export default ColorItems;
