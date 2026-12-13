import AddToCartBtn from "@/components/pages/cart/AddToCartBtn";
import { CartInterface } from "@/services/types/CartInterface";
import Image from "next/image";
import Link from "next/link";

interface PropsInterface {
  cart: CartInterface;
}
const CartCard = ({ cart }: PropsInterface) => {
  return (
    <div className="flex flex-col md:flex-row gap-2.5 bg-white rounded-md p-2.5">
      <div className="grow flex flex-row ">
        <Link
          href={`/products/${cart.product.slug}?color=${cart.item.id}`}
          className="relative w-28 h-33.5"
        >
          <Image
            src={cart.item.media.main.file}
            width={112}
            height={134}
            alt={cart.product.name_en}
            className="w-full h-full object-contain"
          />
        </Link>
        <div className="grow grid content-start gap-2.5">
          <Link
            href={`/products/${cart.product.slug}?color=${cart.item.id}`}
            className="font-medium text-sm leading-[190%] text-text-black truncate"
          >
            {cart.product.name_en}
          </Link>
          <div className="flex gap-2.5 items-center">
            {/* COLOR PART  */}
            <div className="rounded-[10px] border-2 w-8.25 h-8.25 border-body overflow-hidden">
              <Image
                src={cart.item.color.media.icon.file}
                width={33}
                height={33}
                alt="mobile"
              />
            </div>
            <span className="font-normal text-xs leading-[191%] text-stroke">
              {cart.item.color.name_en}
            </span>
          </div>
        </div>
      </div>
      <div className="flex md:flex-col gap-2.5 justify-between">
        <AddToCartBtn cart={cart} bg="bg-body" />
        <div className="grid gap-0.5">
          {!!cart.item.has_discount && (
            <span className="font-medium text-xs text-stroke leading-[170%] tracking-[0.01em] line-through">
              ${cart.item.price_prettified}
            </span>
          )}
          <span className="text-left font-medium text-xl leading-[170%] tracking-[0.1]">
            {cart.item.discounted_prettified}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
