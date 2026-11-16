import OutlineColorsSquare from "@/components/icons/OutlineColorsSquare";
import TickIcon from "@/components/icons/TickIcon";
import { getAttributeValue } from "@/services/helpers";
import { withQuery } from "@/services/hooks/serverHooks";
import { SearchParamsType } from "@/services/types";
import {
  ProductAttributeInterface,
  ProductItemInterface,
} from "@/services/types/ProductInterface";
import Image from "next/image";
import Link from "next/link";

interface PropsInterface {
  selectedItem?: ProductItemInterface;
  productItems: ProductItemInterface[] | [];
  ProductName: string;
  queries: SearchParamsType;
  mainAttributes: ProductAttributeInterface[] | [];
}
const ProductSummaryInformation = ({
  selectedItem,
  productItems,
  ProductName,
  queries,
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
        <div className="flex gap-2.5 items-center flex-wrap py-1.5">
          {productItems.map((item) => (
            <Link
              key={item.id}
              href={withQuery(queries, { color: item.id })}
              scroll={false}
              className={`relative w-8.5 h-8.5 rounded-[10px] border-2 overflow-hidden
                 ${item.id == selectedItem?.id ? "border-main-secondary" : " border-body "}`}
            >
              {item.id == selectedItem?.id && (
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-text-white">
                  <TickIcon />
                </span>
              )}
              <Image
                src={item.color.media.icon.file}
                width={34}
                height={34}
                alt={`${ProductName} ${item.color.media.icon.name}`}
                className="w-full h-auto object-contain"
              />
            </Link>
          ))}
        </div>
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
