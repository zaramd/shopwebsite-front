import OutlineColorsSquare from "@/components/icons/OutlineColorsSquare";
import { getAttributeValue } from "@/services/helpers";
import {
  ProductAttributeInterface,
  ProductItemInterface,
} from "@/services/types/ProductInterface";
import Image from "next/image";
import ColorItems from "./ColorItems";

interface PropsInterface {
  productItems: ProductItemInterface[] | [];
  ProductName: string;
  mainAttributes: ProductAttributeInterface[] | [];
}
const ProductSummaryInformation = ({
  productItems,
  ProductName,
  mainAttributes,
}: PropsInterface) => {
  return (
    <div className="flex flex-col gap-2.5 p-2.5 rounded-md bg-body">
      {/* choose Color Section  */}
      <div className="flex gap-2.5 w-full rounded-normal bg-white overflow-hidden">
        <div className="flex gap-1.5 items-center justify-center p-2.5 bg-main-trinity text-text-white">
          <OutlineColorsSquare />
          <span className="font-medium text-sm leading-[102%] text-nowrap">
            choose color:
          </span>
        </div>
        {/* Colors Section  */}
        <ColorItems productItems={productItems} ProductName={ProductName} />
      </div>
      {/* Attribute Section  */}
      <div className="flex-1 rounded-normal p-2.5 bg-white">
        <div className="grid gap-2.5">
          {mainAttributes.map((attr) => (
            <div
              key={attr.id}
              className="flex items-center justify-start gap-2.5"
            >
              <div className="flex items-center justify-center gap-2.5">
                <div className="relative w-6 h-6 rounded-[10px] border-2 overflow-hidden">
                  <Image
                    src={attr.attribute.media.icon.file}
                    width={24}
                    height={24}
                    alt={`${ProductName} ${attr.attribute.name}`}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <span className="font-medium text-sm leading-[178%] tracking-[-0.01em]">
                  {attr.attribute.name}:
                </span>
              </div>
              <span className="font-normal text-sm leading-[98%]">
                {getAttributeValue(attr)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSummaryInformation;
