import { ReactNode } from "react";
import ModalLayout from "./ModalLayout";
import CloseCircleIcon from "@/components/icons/CloseCircleIcon";

interface PropsInterface {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const BoxModalLayout = ({ isOpen, onClose, children }: PropsInterface) => {
  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      <div className="relative w-screen lg:w-fit lg:h-fit bg-white rounded-md p-2.5 md:p-5 pt-25 md:pt-15 overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-0 right-0 p-5 md:p-2.5 rounded-bl-[20px] bg-body text-text-black"
        >
          <CloseCircleIcon />
        </button>
        {children}
      </div>
    </ModalLayout>
  );
};

export default BoxModalLayout;
