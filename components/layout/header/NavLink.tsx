"use client";
import { MobileMenueInterface } from "@/services/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavLinkInner from "./NavLinkInner";
import ProfileLink from "./ProfileLink";
import SafeLink from "@/components/SafeLink";

interface PropsInterface {
  navLinkItem: MobileMenueInterface;
  userLoggedIn: boolean;
}
const NavLink = ({ navLinkItem, userLoggedIn }: PropsInterface) => {
  const pathName = usePathname();
  const isActive =
    navLinkItem.exact || navLinkItem.href == "/"
      ? pathName == navLinkItem.href
      : pathName === navLinkItem.href ||
        pathName.startsWith(`${navLinkItem.href}/`);
  if (navLinkItem.href == "/profile")
    return <ProfileLink isActive={isActive} navLinkItem={navLinkItem} userLoggedIn={userLoggedIn} />;
  else
    return (
      <>
        {!navLinkItem.isSpecial ? (
          <SafeLink
            disabled={navLinkItem.href == "/cart" && !userLoggedIn}
            href={navLinkItem.href}
            className={`flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5 transition-colors`}
          >
            <NavLinkInner isActive={isActive} navLinkItem={navLinkItem} />
          </SafeLink>
        ) : (
          <Link href={navLinkItem.href} className="relative">
            <div
              className="absolute w-19 h-19 rounded-full flex items-center justify-center bg-main-primary text-white border-[5px]
             border-bg-main top-0 right-[50%] translate-y-[-50%] translate-x-[50%]"
            >
              {navLinkItem.icon}
            </div>
          </Link>
        )}
      </>
    );
};

export default NavLink;
