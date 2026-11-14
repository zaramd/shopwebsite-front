import Link from "next/link";
import { ReactNode } from "react";

interface PropsInterface {
  label: string;
  icon?: ReactNode;
  href: string;
  scroll?: boolean;
}
const NavigateBtn = ({ label, icon, href, scroll = true }: PropsInterface) => {
  return (
    <Link
      href={href}
      scroll={scroll}
      className="flex gap-1.25 items-center justify-center p-2.5 rounded-normal cursor-pointer text-white bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]"
    >
      {icon}
      <span className="font-normal text-md leading-[102%]">{label}</span>
    </Link>
  );
};

export default NavigateBtn;
