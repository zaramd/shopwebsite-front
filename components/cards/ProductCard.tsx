import Image from "next/image";
import CpuChargeIcon from "../icons/CpuChargeIcon";

interface PropsInterface {
  showLaptop: boolean;
}
const ProductCard = ({ showLaptop }: PropsInterface) => {
  return (
    <div
      className="relative w-full flex flex-col gap-3.75 py-2.5 rounded-lg cursor-pointer 
    bg-[linear-gradient(159.53deg,rgba(219,238,246,0.4)_1.09%,rgba(219,238,246,0.3)_99.09%)] backdrop-blur-[10px] group"
    >
      <div className="relative shrink-0 w-full h-50 pt-2.5">
        <Image
          fill
          src={showLaptop ? "/images/laptop.png" : "/images/image.png"}
          alt="mobile"
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain"
        />
      </div>
      <h3 className="px-2.5 font-medium text-md leading-[191%] text-text-black">
        Xiaomi 11T Pro 5G Mobile Phone (256GB Storage, 8GB RAM)
      </h3>
      {/* Discount Section  */}
      <div className="flex">
        <div className="flex items-center justify-center gap-2.5 p-2.5 bg-main-primary text-white">
          <span className="font-medium text-xs leading-[119%]">20%</span>
          <span className="font-medium text-xs leading-[119%]">Discount</span>
        </div>
        <div className="w-full flex items-center justify-end gap-2.5 p-2.5 bg-main-trinity text-white">
          <span className="font-medium text-xs leading-[119%]">23:10:14</span>
        </div>
      </div>
      {/* Price Section  */}
      <div className="grid gap-5 p-2.5">
        <span className="font-medium text-sm leading-[68%] tracking-[0.01rem] text-text-black line-through decoration-2 decoration-main-primary">
          $1000
        </span>
        <span className="font-medium text-xl leading-[68%] tracking-[0.01rem] text-gray-700">
          $800
        </span>
      </div>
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
    </div>
  );
};

export default ProductCard;
