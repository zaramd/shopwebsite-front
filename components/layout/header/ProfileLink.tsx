import { MobileMenueInterface } from "@/services/types";
import Link from "next/link";
import NavLinkInner from "./NavLinkInner";
import MobileLoginBtn from "./MobileLoginBtn";

interface PropsInterface {
  isActive: boolean;
  navLinkItem: MobileMenueInterface;
  userLoggedIn: boolean;
}
const ProfileLink = ({
  isActive,
  navLinkItem,
  userLoggedIn,
}: PropsInterface) => {
  if (!userLoggedIn) return <MobileLoginBtn navLinkItem={navLinkItem} />;
  return (
    <Link
      href={navLinkItem.href}
      className={`flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5 transition-colors`}
    >
      <NavLinkInner isActive={isActive} navLinkItem={navLinkItem} />
    </Link>
  );
};

export default ProfileLink;
