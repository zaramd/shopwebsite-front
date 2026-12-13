"use client";

import ActionBtn from "@/components/btn/ActionBtn";
import { useCartContext } from "@/services/context/CartContext";
import { useFrontQueryUpdate } from "@/services/hooks/clientHooks";

interface PropsInerface {
  isUserLoggedIn: boolean;
}

const ContinueBtn = ({ isUserLoggedIn }: PropsInerface) => {
  const setFrontQuery = useFrontQueryUpdate();
  const { carts, isPending } = useCartContext();
  
  const handlecontinueBtn = () => {
    if (!isUserLoggedIn) {
      openLoginModal();
      return;
    }
  };
  const openLoginModal = () => {
    setFrontQuery({ login: 1 });
  };
  if (!carts.length && !isPending) return <></>;
  return (
    <ActionBtn
      label="continue"
      disabled={isPending}
      onAction={handlecontinueBtn}
    />
  );
};

export default ContinueBtn;
