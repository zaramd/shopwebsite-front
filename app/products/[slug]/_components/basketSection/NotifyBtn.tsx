"use client";
import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import NotificationBingIcon from "@/components/icons/NotificationBingIcon";
import {
  addToStockNotification,
  removeStockNotification,
} from "@/services/api/profile/ProfileApi";
import { showApiErrors } from "@/services/api/showApiErrors";
import { ProductItemInterface } from "@/services/types/ProductInterface";
import { useEffect, useState } from "react";

interface PropsInterface {
  isDisabled: boolean;
  selectedItem: ProductItemInterface;
}
const NotifyBtn = ({ isDisabled, selectedItem }: PropsInterface) => {
  const [loading, setLoading] = useState(false);
  const [notified, setNotified] = useState(
    !!selectedItem.in_user_stock_notification,
  );
  
  useEffect(() => {
    setNotified(!!selectedItem.in_user_stock_notification);
  }, [selectedItem]);

  const handleClick = () => {
    if (notified) handleRemoveNotify();
    else handleNotifyMe();
  };
  const handleNotifyMe = async () => {
    setLoading(true);
    const response = await addToStockNotification(selectedItem.id);
    setLoading(false);
    if (response.success) {
      setNotified(true);
    }
    showApiErrors(response);
  };

  const handleRemoveNotify = async () => {
    setLoading(true);
    const response = await removeStockNotification(selectedItem.id);
    setLoading(false);
    if (response.success) {
      setNotified(false);
    }
    showApiErrors(response);
  };
  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      className={`relative w-full flex gap-2.5 items-center p-2.5 rounded-normal text-text-black bg-text-white backdrop-blur-xl disabled:cursor-not-allowed! 
      transition-colors hover:text-text-white hover:bg-main-trinity ${notified && "text-text-white! bg-main-primary!"}`}
    >
      {loading && <LoadingSpinIcon className="text-gray-400" size={30} />}
      <NotificationBingIcon />
      <span className="font-medium text-sm leading-[102%]">notify Me</span>
    </button>
  );
};

export default NotifyBtn;
