import Link from "next/link";
import MenuIcon from "../../icons/MenuIcon";
import UserIcon from "../../icons/UserIcon";
import HeaderSearch from "./HeaderSearch";
import ShoppingCart from "./ShoppingCart";
import HomeFilledIcon from "@/components/icons/HomeFilledIcon";
import HomeStrokeIcon from "@/components/icons/HomeStrokeIcon";
import CategoriesFilledIcon from "@/components/icons/CategoriesFilledIcon";
import CategoriesStrokeIcon from "@/components/icons/CategoriesStrokeIcon";
import SaleStrokeIcon from "@/components/icons/SaleStrokeIcon";
import BasketFilledStroke from "@/components/icons/BasketFilledStroke";
import UserStrokeIcon from "@/components/icons/UserStrokeIcon";
import UserFilledIcon from "@/components/icons/UserFilledIcon";
import NavLink from "./NavLink";
import { MobileMenueInterface } from "@/services/types";
import Logo from "../Logo";
import ScaleTwoIcon from "../../icons/ScaleTwoIcon";

const menuItems = [
  {
    label: "mobile",
    to: "/mobile",
  },
  {
    label: "laptop",
    to: "/",
  },
  {
    label: "tablet",
    to: "/",
  },
  {
    label: "tablet",
    to: "/",
  },
];
const HeaderComponent = () => {
  const navLinkItems: MobileMenueInterface[] = [
    {
      exact: true,
      title: "Home",
      isSpecial: false,
      hasNumber: false,
      icon: <HomeStrokeIcon />,
      activeIcon: <HomeFilledIcon />,
      href: "/",
    },
    {
      exact: false,
      title: "categories",
      isSpecial: false,
      hasNumber: false,
      icon: <CategoriesStrokeIcon />,
      activeIcon: <CategoriesFilledIcon />,
      href: "/categories",
    },
    {
      exact: false,
      title: "sales",
      isSpecial: true,
      hasNumber: false,
      icon: <SaleStrokeIcon />,
      activeIcon: <SaleStrokeIcon />,
      href: "/sales",
    },
    {
      exact: false,
      title: "Cart",
      isSpecial: false,
      hasNumber: true,
      icon: <BasketFilledStroke />,
      activeIcon: <BasketFilledStroke />,
      href: "/cart",
    },
    {
      exact: false,
      title: "Profile",
      isSpecial: false,
      hasNumber: false,
      icon: <UserStrokeIcon />,
      activeIcon: <UserFilledIcon />,
      href: "/profile",
    },
  ];
  return (
    <header className="relative">
      {/* Mobile Header */}
      <div className="w-full md:hidden absolute left-[50%] bottom-0 z-10 translate-y-full translate-x-[-50%]">
        <div className="pt-5 w-full bg-main-primary"></div>
        <HeaderSearch />
      </div>

      {/* Menu in mobile */}
      <div className="fixed bottom-0 inset-x-0 z-10 w-full bg-white shadow-[0px_-1px_4px_0px_#0000001F] md:hidden">
        <div className="grid grid-cols-5 ">
          {navLinkItems.map((item, i) => (
            <NavLink key={i} navLinkItem={item} />
          ))}
        </div>
      </div>

      {/*  Desktop Header  */}
      <div className="hidden md:grid">
        <div className="bg-main-primary py-3 shadow-[0_5px_20px_0px_#00000080]">
          <div className="container flex items-center justify-between ">
            <Logo />
            {/* Categories  */}
            <div className="flex items-center gap-7.5">
              <button type="button" className="flex items-center gap-1.5 group">
                <MenuIcon customClass="transition-transform duration-200 group-hover:rotate-90" />
                <span className="font-semibold text-md leading-[120%] text-white">
                  categories
                </span>
              </button>

              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.to}
                  className="text-white-80 transition-all hover:text-white"
                >
                  <span className="font-normal text-md leading-[100%]">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-7">
              {/* Cart And Compare Part  */}
              <div className="flex items-center gap-3.5">
                <ShoppingCart />
                <ScaleTwoIcon />
              </div>
              {/* User Account Part */}
              <Link
                href="/"
                className="flex items-center gap-2.5 p-2.5 rounded-normal bg-white text-text-black transition-all hover:bg-main-secondary hover:text-white"
              >
                <UserIcon />
                <span className="font-normal text-md leading-[57%] tracking-[-0.01em]">
                  User Account
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="container max-w-195 absolute left-[50%] bottom-0 z-10 translate-y-full translate-x-[-50%]">
          <HeaderSearch />
        </div>
      </div>
    </header>
  );
};

export default HeaderComponent;
