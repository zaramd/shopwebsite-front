import BlackScaleTwoIcon from "@/components/icons/BlackScaleTwoIcon";
import OutlineArchiveTickIcon from "@/components/icons/OutlineArchiveTickIcon";
import OutlineHeartTickIcon from "@/components/icons/OutlineHeartTickIcon";
import OutlineMessageTextIcon from "@/components/icons/OutlineMessageTextIcon";
import OutlineShieldTickIcon from "@/components/icons/OutlineShieldTickIcon";
import StarIcon from "@/components/icons/StarIcon";
import CartBtn from "../cartBtn/CartBtn";
import {
  ProductInterface,
  ProductItemInterface,
} from "@/services/types/ProductInterface";
import { useIsLoggedIn } from "@/services/hooks/serverHooks";
import NotifyBtn from "./NotifyBtn";
import { Suspense } from "react";

interface PropsInterface {
  product: ProductInterface;
  selectedItem?: ProductItemInterface;
}

const ProductBasket = async ({ product, selectedItem }: PropsInterface) => {
  const starPercent = product.rate_avg * 100;
  const userLoggedIn = await useIsLoggedIn();
  const notifyBtnDisabled = !userLoggedIn || !product.in_stock_notificationable;

  return (
    <div className="flex flex-col gap-2.5 rounded-md bg-body overflow-hidden">
      <div className="flex flex-col gap-2.5">
        {/* Rate Section  */}
        <div className="flex items-center gap-2.5 bg-main-primary py-2.5 px-5">
          <div className="flex items-center justify-center gap-1.25">
            <div className="relative inline-block h-6 w-6">
              <span className="text-white">
                <StarIcon />
              </span>
              <div
                style={{ width: `${starPercent}%` }}
                className="absolute inset-0 overflow-hidden"
              >
                <span className="text-gold">
                  <StarIcon />
                </span>
              </div>
            </div>
            <span className="font-medium text-lg leading-[102%] text-text-white">
              {product.rate_avg}
            </span>
          </div>
          {/* Rate Section  */}
          <div className="flex items-center justify-center gap-1.25 text-text-white">
            <OutlineMessageTextIcon />
            <span className="font-medium text-lg leading-[102%]">
              {product.comment_count}
            </span>
          </div>
          {/* Register Section  */}
          <div className="flex items-center justify-center gap-1.25 text-text-white">
            <OutlineArchiveTickIcon />
            <span className="font-medium text-lg leading-[102%]">
              Registry guarantee
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 px-2.5">
          {/* Btns Section  */}
          <div className="grid grid-cols-3 gap-2.5  items-center">
            <button
              type="button"
              className="w-full flex gap-2.5 items-center p-2.5 rounded-normal bg-text-white backdrop-blur-xl"
            >
              <BlackScaleTwoIcon />
              <span className="font-medium text-sm leading-[102%] text-text-black">
                compare
              </span>
            </button>
            {selectedItem && (
              <Suspense fallback={<div>loading...</div>}>
                <NotifyBtn
                  isDisabled={notifyBtnDisabled}
                  selectedItem={selectedItem}
                />
              </Suspense>
            )}
            <button
              type="button"
              className="w-full flex gap-2.5 items-center p-2.5 rounded-normal bg-text-white backdrop-blur-xl"
            >
              <OutlineHeartTickIcon />
              <span className="font-medium text-sm leading-[102%] text-text-black">
                interested
              </span>
            </button>
          </div>
          {/* Seprator  */}
          <div className="w-full border border-hr-gray rounded-[7px]" />
          {/* Gurantee Section  */}
          <div className="flex gap-2.5 w-full rounded-normal bg-white overflow-hidden">
            <div className="flex gap-1.5 items-center justify-center p-2.5 bg-main-trinity text-text-white">
              <OutlineShieldTickIcon />
              <span className="font-medium text-sm leading-[102%]">
                Gurantee:
              </span>
            </div>
            <div className="flex gap-2.5 items-center">
              <span className="font-medium text-sm leading-[102%] text-text-black">
                {selectedItem?.guarantee.name}
              </span>
            </div>
          </div>
          <span className="font-medium text-sm leading-[178%] tracking-[-0.01em] text-main-trinity">
            You will earn {product.point_amount} points by purchasing this
            product.
          </span>
        </div>
      </div>

      {/* Price Part  */}
      <div className="flex-1 flex flex-col justify-end gap-2.5 p-2.5">
        <div className="grid gap-2.5 items-center justify-end">
          {!!selectedItem?.has_discount && (
            <span className="font-medium text-sm leading-[68%] text-stroke line-through decoration-2 decoration-main-primary">
              {selectedItem.price_prettified}
            </span>
          )}
          <span className="font-medium text-xl leading-[68%] tracking-[0.01rem] text-gray-700">
            {selectedItem?.discounted}
          </span>
        </div>
        {/* TODO: mach diese Teil nach login Teil */}
        {/* Add Btn  */}
        <div className="w-full hidden md:block">
          <CartBtn />
        </div>
      </div>
      {/* Mobile Cart Button */}
      <div className="block md:hidden fixed z-10 bottom-14.5 left-0 bg-white shadow-[0px_-1px_4px_0px_#0000001F] w-full px-5 py-2.5">
        <div className="flex items-center justify-between">
          {/* Price Part  */}
          <div className="grid gap-2.5 items-center justify-end">
            {!!selectedItem?.has_discount && (
              <span className="font-medium text-sm leading-[68%] text-stroke line-through decoration-2 decoration-main-primary">
                {selectedItem.price_prettified}
              </span>
            )}
            <span className="font-medium text-xl leading-[68%] tracking-[0.01rem] text-gray-700">
              {selectedItem?.discounted}
            </span>
          </div>
          <div className="w-fit">
            <CartBtn />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductBasket;
