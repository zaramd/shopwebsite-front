import ArrowDownIcon from "@/components/icons/ArrowDownIcon";
import { getAttributeValue } from "@/services/helpers";
import { ProductAttributeInterface } from "@/services/types/ProductInterface";
import Image from "next/image";

interface PropsInterface {
  attribute: ProductAttributeInterface;
  productName: string;
}
const AttributeCard = ({ attribute, productName }: PropsInterface) => {
  const hasContent = !!attribute.content;
  return (
    <details name="attribute" className="group rounded-lg bg-white">
      <summary
        className={`flex list-none items-center gap-2.5 py-2 px-4 [&::-webkit-details-marker]:hidden ${!!hasContent && "cursor-pointer"}`}
      >
        <div className="relative w-6 h-6 rounded-[10px] border-2 overflow-hidden">
          <Image
            src={attribute.attribute.media.icon.file}
            width={24}
            height={24}
            alt={`${productName} ${attribute.attribute.name}`}
            className="w-full h-auto object-contain"
          />
        </div>
        <span className="font-medium text-sm leading-[178%] tracking-[-0.01em] text-text-black">
          {attribute.attribute.name}
        </span>
        <span className="grow font-normal text-sm leading-[98%] text-text-black/80">
          {getAttributeValue(attribute)}
        </span>
        {!!hasContent && (
          <span className="text-text-black shrink-0 transition-transform duration-300 group-open:rotate-180">
            <ArrowDownIcon />
          </span>
        )}
      </summary>
      {!!hasContent && (
        <div className="px-4 pb-4 text-text-black/70">{attribute.content}</div>
      )}
    </details>
  );
};

export default AttributeCard;
