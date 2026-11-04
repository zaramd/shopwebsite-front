import { ReactNode } from "react";

type bgType = "primary" | "secondary";

interface PropsInterface {
  label: string;
  icon?: ReactNode;
  onAction?: () => void;
  bg?: bgType;
  pulse?: boolean;
}
const ActionBtn = ({
  label,
  icon,
  onAction,
  pulse,
  bg = "primary",
}: PropsInterface) => {
  return (
    <button
      type="button"
      onClick={onAction}
      className={`w-full p-2.5 rounded-normal cursor-pointer ${bg == "primary" && "bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]"}
        ${bg == "secondary" && "bg-main-secondary transition-all hover:bg-main-trinity hover:shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]"}`}
    >
      <div
        className={`flex gap-1.25 items-center justify-center text-white ${!!pulse && "animate-pulse"}`}
      >
        {icon}
        <span className="font-normal text-md leading-[102%] text-nowrap">{label}</span>
      </div>
    </button>
  );
};

export default ActionBtn;
