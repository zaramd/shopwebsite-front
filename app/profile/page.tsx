"use client";
import { logoutApi } from "@/services/api/auth/AuthApi";
import { useCartContext } from "@/services/context/CartContext";
import { useRouter } from "next/navigation";

const Profile = () => {
  const router = useRouter();
  const { emptyCart } = useCartContext();

  const logout = () => {
    logoutApi();
    emptyCart();
    router.push("/");
  };
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <button onClick={logout}>logout</button>
    </div>
  );
};

export default Profile;
