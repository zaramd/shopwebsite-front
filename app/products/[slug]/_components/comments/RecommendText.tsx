import CloseCircleIcon from "@/components/icons/CloseCircleIcon";
import LikeIcon from "@/components/icons/LikeIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import { recomendType } from "@/services/types";

const RecommendText = ({ recomend }: { recomend: recomendType }) => {
  return (
    <>
      {recomend === "recomended" && (
        <div className="flex gap-1.5 items-center text-main-secondary">
          <LikeIcon />
          <span className="font-normal text-sm leading-[175%]">
            I recommend buying this product.
          </span>
        </div>
      )}
      {recomend === "not_sure" && (
        <div className="flex gap-1.5 items-center text-[#FB9600]">
          <OutlineMinusSquare />
          <span className="font-normal text-sm leading-[175%]">
            I am not sure about buying this product.
          </span>
        </div>
      )}
      {recomend === "not" && (
        <div className="flex gap-1.5 items-center text-[#FF0303]">
          <CloseCircleIcon />
          <span className="font-normal text-sm leading-[175%]">
            I do not recommend buying this product.
          </span>
        </div>
      )}
    </>
  );
};

export default RecommendText;
