import ArrowDownIcon from "@/components/icons/ArrowDownIcon";
import Image from "next/image";

const AttributeCard = () => {
  const hasContent = Math.random() < 0.5 ? 0 : 1;
  return (
    <details name="attribute" className="group rounded-lg bg-white">
      <summary
        className={`flex list-none items-center gap-2.5 py-2 px-4 [&::-webkit-details-marker]:hidden ${!!hasContent && "cursor-pointer"}`}
      >
        <Image
          width={24}
          height={24}
          alt="attribute"
          src="/images/image1.png"
        />
        <span className="font-medium text-sm leading-[178%] tracking-[-0.01em] text-text-black">
          CPU:
        </span>
        <span className="grow font-normal text-sm leading-[98%] text-text-black/80">
          Qualcomm Snapdragon 888
        </span>
        {!!hasContent && (
          <span className="text-text-black shrink-0 transition-transform duration-300 group-open:rotate-180">
            <ArrowDownIcon />
          </span>
        )}
      </summary>
      {!!hasContent && (
        <div className="px-4 pb-4 text-text-black/70">
          Views and opinions Views and opinions Views and opinions Views and
          opinions Views and opinions Views and opinions Views and opinions
        </div>
      )}
    </details>
  );
};

export default AttributeCard;
