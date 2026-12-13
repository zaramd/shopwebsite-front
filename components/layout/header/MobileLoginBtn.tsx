"use client";
import { useQueryUpdate } from "@/services/hooks/clientHooks";
import { MobileMenueInterface } from "@/services/types";

interface PropsInterface {
  navLinkItem: MobileMenueInterface;
}
const MobileLoginBtn = ({ navLinkItem }: PropsInterface) => {
  const setQuery = useQueryUpdate();
  const openLoginModal = () => {
    setQuery({ login: 1 });
  };
  return (
    <button
      onClick={openLoginModal}
      className="flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5 transition-colors"
    >
      {navLinkItem.icon}
      <span className="font-normal text-xs leading-[100%]">login</span>
    </button>
  );
};

export default MobileLoginBtn;
