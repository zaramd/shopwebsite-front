import { ReactNode } from "react";
import ModalLayout from "./ModalLayout";
import CloseCircleIcon from "@/components/icons/CloseCircleIcon";

type bgType = "bg-white" | "bg-body";
interface PropsInterface {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  bg?: bgType;
}

const BoxModalLayout = ({
  isOpen,
  onClose,
  bg = "bg-white",
  children,
}: PropsInterface) => {
  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      <div
        className={`relative w-screen lg:w-fit lg:h-fit rounded-md p-2.5 md:p-5 pt-25 md:pt-15 overflow-hidden ${bg}`}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-0 right-0 p-5 md:p-2.5 rounded-bl-[20px] text-text-black ${bg === "bg-white" ? "bg-body" : "bg-white"}`}
        >
          <CloseCircleIcon />
        </button>
        {children}
      </div>
    </ModalLayout>
  );
};

export default BoxModalLayout;
