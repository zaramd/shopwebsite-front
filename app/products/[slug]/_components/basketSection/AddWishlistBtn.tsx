"use client";
import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import OutlineHeartTickIcon from "@/components/icons/OutlineHeartTickIcon";
import {
  addToWishlistApi,
  getIsInUserWishlistApi,
  removeWishlistApi,
} from "@/services/api/profile/ProfileApi";
import { showApiErrors } from "@/services/api/showApiErrors";
import { useEffect, useState, useTransition } from "react";

interface PropsInterface {
  isDisabled: boolean;
  isInUserWishlist: boolean;
  productId: number;
}

const AddWishlistBtn = ({
  isDisabled,
  isInUserWishlist,
  productId,
}: PropsInterface) => {
  const [isInWishlist, setIsInWishlist] = useState(isInUserWishlist);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    getInUserWishlist();
  }, []);

  const getInUserWishlist = async () => {
    if (isDisabled) return;
    const response = await getIsInUserWishlistApi(productId);
    if (response.success) {
      setIsInWishlist(response?.data.in_user_wishlist === 1);
      return;
    }
    showApiErrors(response);
  };

  const handleClick = () => {
    if (isInWishlist) removeWishlist();
    else AddWishlistBtn();
  };
  
  const removeWishlist = () => {
    startTransition(async () => {
      const response = await removeWishlistApi(productId);
      if (response.success) {
        startTransition(() => setIsInWishlist(false));
        return;
      }
      showApiErrors(response);
    });
  };

  const AddWishlistBtn = () => {
    startTransition(async () => {
      const response = await addToWishlistApi(productId);
      if (response.success) {
        startTransition(() => setIsInWishlist(true));
        return;
      }
      showApiErrors(response);
    });
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      className={`relative w-full flex gap-2.5 items-center p-2.5 rounded-normal text-text-black bg-text-white backdrop-blur-xl disabled:cursor-not-allowed!
        transition-colors hover:text-text-white hover:bg-main-trinity ${isPending && "opacity-60"}
       ${isInWishlist && !isPending && "text-text-white! bg-main-primary!"}`}
    >
      {isPending && <LoadingSpinIcon className="text-gray-400" size={30} />}
      <OutlineHeartTickIcon />
      <span className="font-medium text-sm leading-[102%]">interested</span>
    </button>
  );
};

export default AddWishlistBtn;
