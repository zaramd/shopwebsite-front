"use client";
import Carts from "./Carts";
import PriceDetails from "./PriceDetails";
import ContinueBtn from "./ContinueBtn";
import CheckoutFlow from "./CheckoutFlow";
import Image from "next/image";
import { useCartContext } from "@/services/context/CartContext";

interface PropsInterface {
  isUserLoggedIn: boolean;
}

const CartPageComponent = ({ isUserLoggedIn }: PropsInterface) => {
  const { carts } = useCartContext();
  if (!carts.length) return <div>no product found</div>;
  return (
    <>
      <div className="md:col-span-2 flex flex-col gap-2.5">
        <Carts />
      </div>
      <div className="flex flex-col-reverse md:flex-col gap-2.5">
        <div className="flex flex-col gap-2.5 px-2.5 py-5 bg-white rounded-md">
          <PriceDetails />
          <span className="font-normal text-xs leading-[178%] tracking-[-0.01em] text-stroke">
            Shipping costs are calculated based on the address, delivery time,
            weight, and volume of your shipment.
          </span>
          <ContinueBtn isUserLoggedIn={isUserLoggedIn} />
        </div>
        <CheckoutFlow />
        <div className="flex flex-col-reverse md:flex-row items-center justify-between py-2.5 px-5 rounded-md bg-white">
          <p className="font-normal text-xs leading-[178%] tracking-[-0.01em] text-stroke">
            For purchases above $300, all shipping costs are{" "}
            <span className="font-bold text-red">free</span>.
          </p>
          <Image width={155} height={138} alt="shop" src="/images/truck.svg" />
        </div>
      </div>
    </>
  );
};

export default CartPageComponent;
