import CloseCircleIcon from "@/components/icons/CloseCircleIcon";
import LikeIcon from "@/components/icons/LikeIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import { RecommendType } from "@/services/types";

const RecommendText = ({ recommend }: { recommend: RecommendType }) => {
  return (
    <>
      {recommend === "SUGGESTED" && (
        <div className="flex gap-1.5 items-center text-main-secondary">
          <LikeIcon />
          <span className="font-normal text-sm leading-[175%]">
            I recommend buying this product.
          </span>
        </div>
      )}
      {recommend === "NOT_SURE" && (
        <div className="flex gap-1.5 items-center text-[#FB9600]">
          <OutlineMinusSquare />
          <span className="font-normal text-sm leading-[175%]">
            I am not sure about buying this product.
          </span>
        </div>
      )}
      {recommend === "NOT_SUGGESTED" && (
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
