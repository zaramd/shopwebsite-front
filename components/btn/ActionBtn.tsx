import { ReactNode } from "react";

type bgType = "primary" | "secondary" | "body" | "trinity";
type widthType = "w-fit" | "w-full";
interface PropsInterface {
  label: string;
  icon?: ReactNode;
  onAction?: () => void;
  bg?: bgType;
  pulse?: boolean;
  width?: widthType;
}
const ActionBtn = ({
  label,
  icon,
  onAction,
  pulse,
  bg = "primary",
  width = "w-full",
}: PropsInterface) => {
  const primaryBg =
    "text-white bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]";
  const secondaryBg =
    "text-white bg-main-secondary transition-all hover:bg-main-trinity hover:shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]";
  const bodyBg =
    "text-text-black bg-body transition-all hover:text-text-white hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]";
  const trinityBg =
    "text-text-white bg-main-trinity transition-all hover:text-text-black hover:bg-text-white hover:shadow-[inset_1px_1px_2px_0_#00000040,inset_-1px_-1px_4px_0_#FFFFFF]";
  return (
    <button
      type="button"
      onClick={onAction}
      className={`${width} p-2.5 rounded-normal cursor-pointer ${bg == "primary" && primaryBg} ${bg == "secondary" && secondaryBg} 
        ${bg == "body" && bodyBg} ${bg === "trinity" && trinityBg}`}
    >
      <div
        className={`flex gap-1.25 items-center justify-center ${!!pulse && "animate-pulse"}`}
      >
        {icon}
        <span className="font-normal text-md leading-[102%] text-nowrap">
          {label}
        </span>
      </div>
    </button>
  );
};

export default ActionBtn;
