import { useCartContext } from "@/services/context/CartContext";
import { MobileMenueInterface } from "@/services/types";
import { useLinkStatus } from "next/link";

interface PropsInterface {
  isActive: boolean;
  navLinkItem: MobileMenueInterface;
}
const NavLinkInner = ({ isActive, navLinkItem }: PropsInterface) => {
  const { pending } = useLinkStatus();
  const { checkout } = useCartContext();
  return (
    <>
      <div
        className={`relative ${(isActive || pending) && "text-main-secondary!"}`}
      >
        {!isActive && !pending && navLinkItem.icon}
        {(isActive || pending) && navLinkItem.activeIcon}
        {navLinkItem.hasNumber && !!checkout?.total_items_count && (
          <span
            className="absolute bottom-0 right-0 translate-y-[40%] translate-x-[50%] bg-alert-red rounded-xs font-semibold text-[6px] 
              leading-[190%] text-white px-1 border border-white overflow-hidden"
          >
            {checkout?.total_items_count}
          </span>
        )}
      </div>
      <span
        className={`font-normal text-xs leading-[100%] ${(isActive || pending) && "text-main-secondary!"}`}
      >
        {navLinkItem.title}
      </span>
    </>
  );
};

export default NavLinkInner;
