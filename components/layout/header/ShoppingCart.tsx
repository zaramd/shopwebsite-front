import ActionBtn from "@/components/btn/ActionBtn";
import ShoppingCartIcon from "@/components/icons/ShoppingCartIcon";
import TickSquareIcon from "@/components/icons/TickSquareIcon";
import CartCard from "@/components/pages/cart/CartCard";

const ShoppingCart = () => {
  return (
    <div className="group relative">
      <button type="button" className="pl-10">
        <ShoppingCartIcon />
      </button>
      <div className="absolute top-6.25 right-0 z-12 w-108 pt-7 opacity-0 invisible transition-all duration-1000 group-hover:opacity-100 group-hover:visible">
        <div className="w-105 rounded-b-lg border-b-2 border-x-2 bg-white border-main-primary shadow-[0_5px_20px_0px_#00000080] overflow-hidden">
          <div className="grid content-start h-140 px-5 overflow-y-scroll">
            {Array(5)
              .fill(5)
              .map((_, index) => (
                <CartCard key={index} />
              ))}
          </div>
          <div className="flex items-center justify-between py-3.75 px-5 bg-body">
            <div className="grid gap-2.5">
              <span className="font-normal text-xs leading-[191%] text-stroke">
                Total amount:
              </span>
              <span className="text-left font-medium text-xl leading-[170%] tracking-[0.1]">
                $1,000
              </span>
            </div>
            <ActionBtn label="Record Purchase" icon={<TickSquareIcon />} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
