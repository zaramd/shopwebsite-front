import OutlineArrowRightIcon from "@/components/icons/OutlineArrowRightIcon";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import ProductGallerys from "./_components/ProductGallerys";
import ProductSummaryInformation from "./_components/ProductSummaryInformation";
import ProductBasket from "./_components/ProductBasket";
import OutlineShieldTickIcon from "@/components/icons/OutlineShieldTickIcon";
import ProductInformation from "./_components/ProductInformation";
import {
  CommentFilterType,
  ProductPageTabType,
} from "@/services/types/ProductInterface";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    tab?: ProductPageTabType;
    filter?: CommentFilterType;
  }>;
}

const breadcrumpItems = [
  {
    href: "/",
    title: "Online Store",
  },
  {
    href: "/",
    title: "Xiaomi mobile phone",
  },
  {
    href: "/",
    title: "Xiaomi 11t pro 5g mobile phone 256 RAM 8",
  },
];
const ProductPage = async ({ params, searchParams }: Props) => {
  const { slug } = await params;
  const queries = await searchParams;
  const tab = queries.tab ?? "attributes";
  const commentFilter = queries.filter ?? "";

  return (
    <>
      {/* Special Section */}
      <div className="flex justify-center px-2 md:px-5 md:justify-between">
        <div className="flex items-center justify-center gap-2.5 p-5 rounded-b-[10px] bg-main-trinity font-medium text-lg leading-[49%] text-text-white">
          <span>Special sale</span>
          <span>23:10:14</span>
        </div>
      </div>
      {/* Breadcrump Section */}
      <div className="flex gap-0.5 items-center px-2 md:px-5 overflow-x-scroll hide-scrollbar">
        {breadcrumpItems.map((item, i) => {
          const isLast = breadcrumpItems.length - 1 == i;
          return (
            <Fragment key={i}>
              {!isLast ? (
                <div className="flex items-center justify-center gap-0.5">
                  <Link
                    href={item.href}
                    className="font-normal text-sm leading-[110%] text-text-black text-nowrap"
                  >
                    {item.title}
                  </Link>
                  <span className="hidden md:block">
                    <OutlineArrowRightIcon />
                  </span>
                  <span className="block md:hidden">\</span>
                </div>
              ) : (
                <span className="font-medium text-sm leading-[102%] text-main-trinity text-nowrap">
                  {item.title}
                </span>
              )}
            </Fragment>
          );
        })}
      </div>
      {/* Seporator Section */}
      <div className="w-full flex">
        <div className="basis-3/4 md:basis-1/3 h-2.5 bg-[linear-gradient(270deg,rgba(71,143,149,0)_0%,#1C3F3A_100%)]" />
      </div>
      {/* Product image Section  */}
      <div className="grid gap-5 px-2 md:px-5 md:grid-cols-3">
        <ProductGallerys />
        <ProductSummaryInformation />
        <ProductBasket />
      </div>
      {/* Features Section  */}
      <div className="flex items-center justify-center gap-8 py-4.5 bg-body">
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="flex items-center justify-center gap-1 text-text-black"
          >
            <OutlineShieldTickIcon />
            <span className="font-normal text-sm leading-[146%]">
              Online order tracking
            </span>
          </div>
        ))}
      </div>

      {/* Main Information */}
      <ProductInformation
        queries={queries}
        tab={tab}
        commentFilter={commentFilter}
      />
    </>
  );
};

export default ProductPage;
