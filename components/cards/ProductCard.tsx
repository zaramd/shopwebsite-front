import Image from "next/image";
import CpuChargeIcon from "../icons/CpuChargeIcon";
import { ProductSummaryInterface } from "@/services/types/ProductInterface";
import Link from "next/link";
import CountDown from "../CountDown";

type bgType = "bg-white" | "bg-body";

interface PropsInterface {
  product: ProductSummaryInterface;
  bg: bgType;
}
const ProductCard = ({ product, bg }: PropsInterface) => {
  const bgWhite =
    "bg-[linear-gradient(159.53deg,rgba(219,238,246,0.4)_1.09%,rgba(219,238,246,0.3)_99.09%)]";
  const bgBody =
    "bg-[linear-gradient(159.53deg,rgba(255,255,255,0.4)_1.09%,rgba(255,255,255,0.3)_99.09%)]";
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`relative w-full min-h-98.25 flex flex-col justify-between gap-3.75 py-2.5 rounded-lg cursor-pointer 
     backdrop-blur-[10px] group ${bg === "bg-white" && bgWhite} ${bg === "bg-body" && bgBody}`}
    >
      <div className="relative shrink-0 w-full h-50 pt-2.5">
        {/* TODO: set default image for product im public images  */}
        <Image
          fill
          src={
            product.main_image
              ? product.main_image.file
              : "/images/productDefaultImage.png"
          }
          alt={product.name_en}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain"
        />
      </div>
      <h3 className="px-2.5 font-medium text-md leading-[191%] text-text-black text-nowrap truncate">
        {product.name_en}
      </h3>
      {/* special Section  */}

      {product.is_special === 1 && (
        <div className="flex">
          <div className="flex items-center justify-center gap-2.5 p-2.5 bg-main-primary text-white">
            <span className="font-medium text-xs leading-[119%]">
              {product.discount_type == "AMOUNT" && "$"}
              {product.discount_type == "AMOUNT"
                ? product.discount_in_amount
                : product.discount_in_percent}
              {product.discount_type == "PERCENT" && "%"}
            </span>
            <span className="font-medium text-xs leading-[119%] text-nowrap truncate">
              {product.special?.name}
            </span>
          </div>
          {/* TODO: Implement count down  */}
          <div className="w-full flex items-center justify-end gap-2.5 p-2.5 bg-main-trinity text-white">
            {product.special?.to_expire_in_timestamp && (
              <CountDown
                className="font-medium text-xs leading-[119%]"
                targetDate={product.special?.to_expire_in_timestamp * 1000}
              />
            )}
          </div>
        </div>
      )}
      {/* Price Section  */}
      <div className="grid gap-5 p-2.5">
        {product.discounted && (
          <span className="font-medium text-sm leading-[68%] tracking-[0.01rem] text-text-black line-through decoration-2 decoration-main-primary">
            ${product.price_prettified}
          </span>
        )}
        <span className="font-medium text-xl leading-[68%] tracking-[0.01rem] text-gray-700">
          $
          {product.discounted
            ? product.discounted_prettified
            : product.price_prettified}
        </span>
      </div>
      {/* TODO: Implement product attribites  */}
      <div
        className="absolute top-0 w-full h-full p-5 flex flex-col gap-3.75 opacity-0 rounded-lg transition-all duration-600 group-hover:opacity-100
      group-active:opacity-100 backdrop-blur-[20px] bg-linear-[159.53deg] from-white/40 from-1.09% to-white/30 to-99.09%"
      >
        <div className="grid">
          <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
            <CpuChargeIcon />
            <span className="font-normal text-sm leading-[74%] text-text-black">
              cpu
            </span>
          </div>
          <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
            <span className="font-normal text-xs leading-[102%] text-text-black">
              Snapdragon™️ 888 (5g)
            </span>
          </div>
        </div>
        <div className="grid">
          <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
            <CpuChargeIcon />
            <span className="font-normal text-sm leading-[74%] text-text-black">
              cpu
            </span>
          </div>
          <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
            <span className="font-normal text-xs leading-[102%] text-text-black">
              Snapdragon™️ 888 (5g)
            </span>
          </div>
        </div>
        <div className="grid">
          <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
            <CpuChargeIcon />
            <span className="font-normal text-sm leading-[74%] text-text-black">
              cpu
            </span>
          </div>
          <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
            <span className="font-normal text-xs leading-[102%] text-text-black">
              Snapdragon™️ 888 (5g)
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.25">
          <div className="grid">
            <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
              <CpuChargeIcon />
              <span className="font-normal text-sm leading-[74%] text-text-black">
                cpu
              </span>
            </div>
            <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
              <span className="font-normal text-xs leading-[102%] text-text-black">
                Snapdragon™️ 888 (5g)
              </span>
            </div>
          </div>
          <div className="grid">
            <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
              <CpuChargeIcon />
              <span className="font-normal text-sm leading-[74%] text-text-black">
                cpu
              </span>
            </div>
            <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
              <span className="font-normal text-xs leading-[102%] text-text-black">
                Snapdragon™️ 888 (5g)
              </span>
            </div>
          </div>
          <div className="grid">
            <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
              <CpuChargeIcon />
              <span className="font-normal text-sm leading-[74%] text-text-black">
                cpu
              </span>
            </div>
            <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
              <span className="font-normal text-xs leading-[102%] text-text-black">
                Snapdragon™️ 888 (5g)
              </span>
            </div>
          </div>
          <div className="grid">
            <div className="flex items-center gap-1.25 p-1.25 bg-white shadow-[0_0_3px_0_#00000066] rounded-t-lg">
              <CpuChargeIcon />
              <span className="font-normal text-sm leading-[74%] text-text-black">
                cpu
              </span>
            </div>
            <div className="flex items-center gap-1.25 p-1.25 bg-white/50 backdrop-blur-[20px] rounded-b-lg">
              <span className="font-normal text-xs leading-[102%] text-text-black">
                Snapdragon™️ 888 (5g)
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
