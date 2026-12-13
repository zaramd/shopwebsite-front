"use client";

import {
  useFrontQueryUpdate,
} from "@/services/hooks/clientHooks";
import { ProductPageTabType } from "@/services/types/ProductInterface";
import { useSearchParams } from "next/navigation";

const tabs: {
  title: string;
  key: ProductPageTabType;
}[] = [
  {
    title: "Full Specifications",
    key: "",
  },
  {
    title: "Brief Introduction",
    key: "brief",
  },
  {
    title: "Product Articles",
    key: "articles",
  },
  {
    title: "Views and Comments",
    key: "comments",
  },
];
const ProductInformationHeader = () => {
  const setFrontQuery = useFrontQueryUpdate();
  const searchParams = useSearchParams();
  const selectedTab = searchParams.get("tab");

  return (
    <div className="flex gap-2.5 py-3.75 px-5 rounded-md bg-body overflow-y-scroll hide-scrollbar">
      {tabs.map((tab, i) => {
        const isSelected = selectedTab ? selectedTab === tab.key : i == 0;

        return (
          <button
            key={i}
            type="button"
            onClick={() => setFrontQuery({ tab: tab.key })}
            className={`basis-1/9 p-2.5 rounded-sm ${isSelected ? "bg-main-trinity shadow-[inset_-1px_1px_2px_0_#233334A8,inset_1px_-1px_2px_0_#CCFBFF]" : "bg-text-white"}`}
          >
            <span
              className={`font-normal text-sm leading-[98%] text-nowrap ${isSelected ? "text-text-white" : "text-text-black"}`}
            >
              {tab.title}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ProductInformationHeader;
