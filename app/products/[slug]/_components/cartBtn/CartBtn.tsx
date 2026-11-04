import ActionBtn from "@/components/btn/ActionBtn";
import NavigateBtn from "@/components/btn/NavigateBtn";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import BagIcon from "@/components/icons/BagIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";

const CartBtn = () => {
  const hasProductInCart = Math.random() > 0.5 ? 1 : 0;
  if (hasProductInCart)
    return <ActionBtn label="Add to cart" icon={<AddSquareIcon />} />;
  else
    return (
      <div className="flex items-centr justify-between">
        <div className="hidden md:block">
          <NavigateBtn href="/cart" label="View Cart" icon={<BagIcon />} />
        </div>
        <div className="flex items-center justify-between gap-5 py-2 px-2.25 rounded-lg bg-body md:bg-white">
          <button className="text-main-trinity">
            <OutlineMinusSquare />
          </button>
          {/* TODO: when es 1 ist  */}
          {/* <button className="text-red">
                <TrashIcon />
              </button> */}
          <span className="font-extrabold text-[22px] leading-[170%] tracking-widest">
            2
          </span>
          <button
            disabled={true}
            className="text-main-trinity transition-opacity disabled:opacity-30 disabled:cursor-not-allowed!"
          >
            <AddSquareIcon />
          </button>
        </div>
      </div>
    );
};

export default CartBtn;
