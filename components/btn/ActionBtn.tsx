import { ReactNode } from "react";

interface PropsInterface {
  label: string;
  icon?: ReactNode;
  onAction?: () => void;
}
const ActionBtn = ({ label, icon, onAction }: PropsInterface) => {
  return (
    <button
      type="button"
      onClick={onAction}
      className="flex gap-1.25 items-center justify-center p-2.5 rounded-normal cursor-pointer text-white bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]"
    >
      {icon}
      <span className="font-normal text-md leading-[102%]">{label}</span>
    </button>
  );
};

export default ActionBtn;
