import VideoPlayer from "@/components/VideoPlayer";
import { ProductSidebarInterface } from "@/services/types/ProductInterface";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

interface PropsInterface {
  sidebar: ProductSidebarInterface;
}

const SidebarCard = ({ sidebar }: PropsInterface) => {
  const isVideo = sidebar.is_video;
  //  TODO : MACH etwas wenn sidebar eine outsource video ist
  return (
    <ActionBtn href={isVideo ? undefined : sidebar.link}>
      <div className="absolute z-1 top-[-7%] left-[-5%] rounded-[40px] pb-1.25 pt-6 pr-5 pl-10 bg-main-secondary">
        <span className="font-medium text-lg leading-[100%] text-body">
          {isVideo ? "Video" : "Article"}
        </span>
      </div>

      <div className="w-full h-full relative">
        {isVideo ? (
          <VideoPlayer src={sidebar.link} poster={sidebar.poster_file} />
        ) : (
          <Image
            src={sidebar.poster_file}
            width={430}
            height={200}
            alt="alt"
            className="w-full h-auto object-contain"
          />
        )}
      </div>
      <div className="absolute bottom-0 w-full p-2.5 backdrop-blur-md bg-[linear-gradient(90.37deg,rgba(255,255,255,0.3)_0.98%,rgba(255,255,255,0.4)_99.78%)]">
        <h3 className="font-medium text-lg leading-[81%] text-text-white">
          {sidebar.title}
        </h3>
      </div>
    </ActionBtn>
  );
};

export default SidebarCard;

interface ActionBtnInterface {
  children: ReactNode;
  href?: string;
}
const baseClass =
  "w-full h-[200px] shrink-0 relative rounded-[10px] overflow-hidden";

const ActionBtn = ({ children, href }: ActionBtnInterface) => {
  if (href)
    return (
      <Link target="_blank" href={href} className={baseClass}>
        {children}
      </Link>
    );
  else return <div className={baseClass}>{children}</div>;
};
