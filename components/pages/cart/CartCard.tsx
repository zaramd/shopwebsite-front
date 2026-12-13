import { CartInterface } from "@/services/types/CartInterface";
import Image from "next/image";
import Link from "next/link";
import AddToCartBtn from "./AddToCartBtn";

interface PropsInterface {
  cart: CartInterface;
  isLast: boolean;
}
const CartCard = ({ cart, isLast }: PropsInterface) => {
  return (
    <div className={`grid gap-5 py-5 ${!isLast && "border-b-2 border-gray"}`}>
      {/* INFORMATION PART  */}
      <div className="flex gap-5 items-center justify-start">
        <Link href={`/products/${cart.product.slug}?color=${cart.item.id}`}>
          <Image
            src={cart.item.media.main.file}
            width={106}
            height={127}
            alt={cart.product.name_en}
          />
        </Link>
        <div className="grid gap-5">
          <Link
            href={`/products/${cart.product.slug}?color=${cart.item.id}`}
            className="font-medium text-sm leading-[190%] text-text-black truncate"
            title="  Xiaomi 11T Pro 5G Mobile Phone – 256GB Storage, 8GB RAM Xiaomi 11T Pro 5G Mobile Phone – 256GB Storage, 8GB RAM"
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
      <div className="flex items-center justify-between">
        <AddToCartBtn cart={cart} bg="bg-body" />
        <div className="grid gap-2.5">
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
