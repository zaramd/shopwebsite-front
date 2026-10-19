import HomeStrokeIcon from "@/components/icons/HomeStrokeIcon";
import Image from "next/image";
import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col gap-2.5 items-center justify-center">
      <Image
        src="/images/notFoundAnimate.svg"
        width={400}
        height={400}
        alt="not found"
        className="w-[60%] h-auto md:w-[30%]"
      />
      <span className="font-bold text-md leading-[102%] text-text-black">
        page not founded
      </span>
      <span className="font-medium text-md leading-[102%] text-text-black">
        return to home page
      </span>
      <Link
        href="/"
        className="flex gap-1.25 items-center justify-center p-2.5 rounded-normal cursor-pointer text-white
         bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]"
      >
        <HomeStrokeIcon />
        <span className="font-normal text-md leading-[102%]">home</span>
      </Link>
    </div>
  );
};

export default NotFoundPage;
