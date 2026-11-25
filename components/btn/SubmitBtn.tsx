import { ReactNode } from "react";
import LoadingSpinIcon from "../icons/LoadingSpinIcon";

type bgType = "primary" | "secondary" | "body";

interface PropsInterface {
  label: string;
  icon?: ReactNode;
  bg?: bgType;
  isLoading?: boolean;
}
const SubmitBtn = ({
  label,
  icon,
  bg = "secondary",
  isLoading,
}: PropsInterface) => {
  const primaryBg =
    "text-white bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]";
  const secondaryBg =
    "text-white bg-main-secondary transition-all hover:bg-main-trinity hover:shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]";
  const bodyBg =
    "text-text-black bg-body transition-all hover:text-text-white hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]";
  return (
    <button
      type="submit"
      disabled={isLoading}
      className={`relative w-full p-2.5 rounded-normal cursor-pointer ${bg == "primary" && primaryBg} ${bg == "secondary" && secondaryBg} 
        ${bg == "body" && bodyBg} disabled:cursor-not-allowed!`}
    >
      {isLoading && <LoadingSpinIcon className="text-gray-400" size={30} />}
      <div className="flex gap-1.25 items-center justify-center">
        {icon}
        <span className="font-normal text-md leading-[102%]">{label}</span>
      </div>
    </button>
  );
};

export default SubmitBtn;
