"use client";
import { useCartContext } from "@/services/context/CartContext";

const PriceDetails = () => {
  const { checkout } = useCartContext();

  return (
    <>
      <span className="font-medium text-lg leading-[178%] tracking-[-0.01em] text-main-trinity">
        Total points collected with this purchase:{" "}
        {checkout?.total_club_point_prettified} points
      </span>
      <div className="flex items-center justify-between text-text-black">
        <span className="font-normal text-md leading-[191%]">
          Price of goods ({checkout?.total_items_count_prettified}):
        </span>
        <span className="font-medium text-xl leading-[170%] tracking-widest">
          ${checkout?.total_items_amount_prettified}
        </span>
      </div>
      <div className="flex items-center justify-between text-red">
        <span className="font-normal text-md leading-[191%]">
          Total discounts:
        </span>
        <span className="font-medium text-xl leading-[170%] tracking-widest">
          ${checkout?.total_discount_prettified}
        </span>
      </div>
      <div className="flex items-center justify-between py-2.5 px-5 bg-body rounded-normal text-text-black">
        <span className="font-medium text-md leading-[191%]">
          Total prices:
        </span>
        <span className="font-medium text-xl leading-[170%] tracking-widest">
          ${checkout?.total_payable_prettified}
        </span>
      </div>
    </>
  );
};

export default PriceDetails;
