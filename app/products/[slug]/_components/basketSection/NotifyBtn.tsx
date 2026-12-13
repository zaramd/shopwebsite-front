"use client";
import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import NotificationBingIcon from "@/components/icons/NotificationBingIcon";
import {
  addToStockNotificationApi,
  removeStockNotificationApi,
  userStockNotificationApi,
} from "@/services/api/profile/ProfileApi";
import { showApiErrors } from "@/services/api/showApiErrors";
import { useProductContext } from "@/services/context/ProductContext";
import { useEffect, useState, useTransition } from "react";

interface PropsInterface {
  isDisabled: boolean;
}
const NotifyBtn = ({ isDisabled }: PropsInterface) => {
  const { selectedProductItem } = useProductContext();
  const [notified, setNotified] = useState(false);
  const [isPending, startTransition] = useTransition();
  useEffect(() => {
    getUserStockNotification();
  }, [selectedProductItem.id]);

  const getUserStockNotification = () => {
    if (isDisabled) return;
    startTransition(async () => {
      const response = await userStockNotificationApi(selectedProductItem.id);
      if (response.success) {
        startTransition(() =>
          setNotified(response?.data.in_user_stock_notification === 1),
        );
        return;
      }
      showApiErrors(response);
    });
  };
  const handleClick = () => {
    if (notified) handleRemoveNotify();
    else handleNotifyMe();
  };
  const handleNotifyMe = async () => {
    startTransition(async () => {
      const response = await addToStockNotificationApi(selectedProductItem.id);
      if (response.success) {
        startTransition(() => setNotified(true));
      }
      showApiErrors(response);
    });
  };

  const handleRemoveNotify = async () => {
    startTransition(async () => {
      const response = await removeStockNotificationApi(selectedProductItem.id);
      if (response.success) {
        startTransition(() => setNotified(false));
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
       ${notified && !isPending && "text-text-white! bg-main-primary!"}`}
    >
      {isPending && <LoadingSpinIcon className="text-gray-400" size={30} />}
      <NotificationBingIcon />
      <span className="font-medium text-sm leading-[102%]">notify Me</span>
    </button>
  );
};

export default NotifyBtn;
