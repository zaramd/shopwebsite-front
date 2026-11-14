import CpuChargeIcon from "@/components/icons/CpuChargeIcon";
import OutlineColorsSquare from "@/components/icons/OutlineColorsSquare";
import TickIcon from "@/components/icons/TickIcon";
import Image from "next/image";

const ProductSummaryInformation = () => {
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
          <button className="relative w-8.5 h-8.5 rounded-[10px] border-2 border-main-secondary overflow-hidden">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-text-white">
              <TickIcon />
            </span>
            <Image src="/images/image1.png" width={34} height={34} alt="alt" />
          </button>
          {Array.from({ length: 4 }, (_, i) => (
            <button
              type="button"
              key={i}
              className="w-8.5 h-8.5 rounded-[10px] border-2 border-body overflow-hidden"
            >
              <Image
                src="/images/image1.png"
                width={34}
                height={34}
                alt="alt"
              />
            </button>
          ))}
        </div>
      </div>
      {/* Attribute Section  */}
      <div className="flex-1 rounded-normal p-2.5 bg-white">
        <div className="grid gap-2.5">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="flex items-center justify-start gap-2.5">
              <div className="flex items-center justify-center gap-2.5">
                <CpuChargeIcon />
                <span className="font-medium text-sm leading-[178%] tracking-[-0.01em]">
                  CPU:
                </span>
              </div>
              <span className="font-normal text-sm leading-[98%]">Qualcomm Snapdragon 888</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSummaryInformation;
