import AddSquareIcon from "@/components/icons/AddSquareIcon";
import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import TrashIcon from "@/components/icons/TrashIcon";
import { useCartContext } from "@/services/context/CartContext";
import { CartInterface } from "@/services/types/CartInterface";
import { useTransition } from "react";

type bgType = "bg-body" | "bg-white";
interface PropsInterface {
  cart: CartInterface;
  bg: bgType;
}
const AddToCartBtn = ({ cart, bg }: PropsInterface) => {
  const [isPending, startTransition] = useTransition();
  const { addToCart } = useCartContext();
  const maxAllowedQty = Math.min(cart.item.max_cart_qty, cart.item.stock);
  const addBtnIsDisabled = (cart?.qty ?? 0) >= maxAllowedQty;

  const handleAddToCart = (qty: number) => {
    startTransition(() => {
      addToCart({
        product_item_id: cart.item.id,
        qty,
      });
    });
  };
  return (
    <div
      className={`relative flex items-center justify-between gap-5 py-0.5 px-2.25 rounded-lg ${bg}`}
    >
      {isPending && <LoadingSpinIcon className="text-gray-400" size={30} />}

      <button
        disabled={isPending}
        onClick={() => handleAddToCart(cart.qty - 1)}
        className="text-red transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
      >
        {cart.qty == 1 ? (
          <span className="text-red">
            <TrashIcon />
          </span>
        ) : (
          <span className="text-main-trinity">
            <OutlineMinusSquare />
          </span>
        )}
      </button>

      <span className="font-extrabold text-[22px] leading-[170%] tracking-widest">
        {cart.qty}
      </span>
      <button
        disabled={addBtnIsDisabled || isPending}
        onClick={() => handleAddToCart(cart.qty + 1)}
        className="text-main-trinity transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
      >
        <AddSquareIcon />
      </button>
    </div>
  );
};

export default AddToCartBtn;
