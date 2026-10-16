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
import HomeFilledIcon from "@/components/icons/HomeFilledIcon";
import HomeStrokeIcon from "@/components/icons/HomeStrokeIcon";
import CategoriesFilledIcon from "@/components/icons/CategoriesFilledIcon";
import CategoriesStrokeIcon from "@/components/icons/CategoriesStrokeIcon";
import SaleStrokeIcon from "@/components/icons/SaleStrokeIcon";
import BasketFilledStroke from "@/components/icons/BasketFilledStroke";
import UserStrokeIcon from "@/components/icons/UserStrokeIcon";
import UserFilledIcon from "@/components/icons/UserFilledIcon";
import MenuRectangleLeft from "@/components/icons/MenuRectangleLeft";
import MenuRectangleRight from "@/components/icons/MenuRectangleRight";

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
    <header className="relative">
      {/* Mobile Header */}
      <div
        className="w-full md:hidden absolute left-[50%]
         bottom-0 z-10 translate-y-full translate-x-[-50%]"
      >
        <div className="pt-5 w-full bg-main-primary"></div>

        <HeaderSearch />
      </div>

      {/* Menu in mobile */}
      <div className="fixed bottom-0 inset-x-0 z-10 w-full bg-white shadow-[0px_-1px_4px_0px_#0000001F] md:hidden">
        <div className="grid grid-cols-5 ">
          {/* Home  */}
          <div className="flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5">
            <HomeStrokeIcon />
            {/* <HomeFilledIcon /> */}
            <span className="font-normal text-xs leading-[100%]">home</span>
          </div>
          {/* Categories  */}
          <div className="flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5">
            <CategoriesStrokeIcon />
            {/* <CategoriesFilledIcon /> */}
            <span className="font-normal text-xs leading-[100%]">
              categories
            </span>
          </div>
          {/* sales  */}
          <div className="relative">
            <div
              className="absolute w-19 h-19 rounded-full flex items-center justify-center bg-main-primary text-white border-[5px]
             border-bg-main top-0 right-[50%] translate-y-[-50%] translate-x-[50%]"
            >
              <SaleStrokeIcon />
            </div>
          </div>
          {/* Shopping Cart  */}
          <div className="flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5">
            <div className="relative">
              <BasketFilledStroke />
              <span
                className="absolute bottom-0 right-0 translate-y-[40%] translate-x-[50%] bg-alert-red rounded-xs font-semibold text-[6px] 
              leading-[190%] text-white px-1 border border-white overflow-hidden"
              >
                2
              </span>
            </div>
            <span className="font-normal text-xs leading-[100%]">Cart</span>
          </div>
          {/* Profile  */}
          <div className="flex flex-col items-center justify-center gap-0.5 text-text-black py-2.5 px-5">
            <UserStrokeIcon />
            {/* <UserFilledIcon /> */}
            <span className="font-normal text-xs leading-[100%]">Profile</span>
          </div>
        </div>
      </div>

      {/*  Desktop Header  */}
      <div className="hidden md:grid">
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
        <div
          className="container max-w-195 absolute left-[50%]
         bottom-0 z-10 translate-y-full translate-x-[-50%]"
        >
          <HeaderSearch />
        </div>
      </div>
    </header>
  );
};

export default HeaderComponent;
