"use client";
import Link from "next/link";
import MenuIcon from "../../icons/MenuIcon";
import ShoppingCartIcon from "../../icons/ShoppingCartIcon";
import ScaleTwo from "../../icons/ScaleTwo";
import UserIcon from "../../icons/UserIcon";
import ActionBtn from "../../btn/ActionBtn";
import TickSquareIcon from "../../icons/TickSquareIcon";
import CartCard from "../../pages/cart/CartCard";
import SearchStatusIcon from "../../icons/SearchStatusIcon";
import HeaderSearch from "./HeaderSearch";
import ShoppingCart from "./ShoppingCart";

const HeaderComponent = () => {
  const menuItems = [
    {
      label: "mobile",
      to: "/",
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
  return (
    <header className="grid">
      <div className="bg-main-primary py-3 shadow-[0_5px_20px_0px_#00000080]">
        <div className="container flex items-center justify-between ">
          {/* LOGO PART  */}
          <div>
            <span className="font-bold text-[32px] leading-10.75 text-main-trinity">
              LOGO
            </span>
          </div>
          {/* CATEGORIES  */}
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
            {/* CART AND COMPARE PART  */}
            <div className="flex items-center gap-3.5">
              <ShoppingCart />
              <ScaleTwo />
            </div>
            {/* USER ACCOUNT PART  */}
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
      <HeaderSearch />
    </header>
  );
};

export default HeaderComponent;
