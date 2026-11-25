"use client";
import UserIcon from "@/components/icons/UserIcon";
import { useQueryUpdate } from "@/services/hooks/clientHooks";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import LoginModal from "./LoginModal";

interface PropsInterface {
  userIsLoggedIn?: boolean;
}
const UserAccountBtn = ({ userIsLoggedIn }: PropsInterface) => {
  const setQuery = useQueryUpdate();
  const searchParams = useSearchParams();
  const showLoginModal = searchParams.get("login");
  const openLoginModal = () => {
    setQuery({ login: 1 });
  };
  return (
    <>
      {userIsLoggedIn ? (
        <Link
          href={"/profile"}
          className="flex items-center gap-2.5 p-2.5 rounded-normal bg-white text-text-black transition-all hover:bg-main-secondary hover:text-white"
        >
          <UserIcon />
          <span className="font-normal text-md leading-[57%] tracking-[-0.01em]">
            User Account
          </span>
        </Link>
      ) : (
        <>
          <button
            type="button"
            onClick={openLoginModal}
            className="flex items-center gap-2.5 p-2.5 rounded-normal bg-white text-text-black transition-all hover:bg-main-secondary hover:text-white"
          >
            <UserIcon />
            <span className="font-normal text-md leading-[57%] tracking-[-0.01em]">
              login
            </span>
          </button>
          {showLoginModal && <LoginModal />}
        </>
      )}
    </>
  );
};

export default UserAccountBtn;
