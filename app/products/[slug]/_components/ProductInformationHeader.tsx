"use client";

import { useQueryUpdate } from "@/services/hooks/clientHooks";
import { ProductPageTabType } from "@/services/types/ProductInterface";
import { useSearchParams } from "next/navigation";

const tabs: {
  title: string;
  key: ProductPageTabType;
}[] = [
  {
    title: "Full specifications",
    key: "attributes",
  },
  {
    title: "Brief introduction",
    key: "brief",
  },
  {
    title: "Product articles",
    key: "articles",
  },
  {
    title: "Views and comments",
    key: "comments",
  },
];
const ProductInformationHeader = () => {
  const setQuery = useQueryUpdate();
  const searchParams = useSearchParams();
  const selectedTab = searchParams.get("tab");

  return (
    <div className="flex gap-2.5 py-3.75 px-5 rounded-md bg-body">
      {tabs.map((tab, i) => {
        const isSelected = selectedTab ? selectedTab === tab.key : i == 0;

        return (
          <button
            key={i}
            type="button"
            onClick={() => setQuery({ tab: tab.key })}
            className={`basis-1/9 p-2.5 rounded-sm ${isSelected ? "bg-main-trinity shadow-[inset_1px_1px_2px_0_#233334A8,inset_-1px_-1px_2px_0_#CCFBFF]" : "bg-text-white"}`}
          >
            <span
              className={`font-normal text-sm leading-[98%] ${isSelected ? "text-text-white" : "text-text-black"}`}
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
