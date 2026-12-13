import CartPageComponent from "./_components/CartPageComponent";
import { useIsLoggedIn } from "@/services/hooks/serverHooks";

const CartPage = async () => {
  const isUserLoggedIn = await useIsLoggedIn();
  return (
    <div className="bg-body rounded-md p-5 grid md:grid-cols-3 gap-5">
      <CartPageComponent isUserLoggedIn={isUserLoggedIn} />
    </div>
  );
};

export default CartPage;
