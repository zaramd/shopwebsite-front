import OutlineArrowRightIcon from "@/components/icons/OutlineArrowRightIcon";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import ProductGallerys from "./_components/ProductGallerys";
import ProductSummaryInformation from "./_components/ProductSummaryInformation";
import ProductBasket from "./_components/basketSection/ProductBasket";
import ProductInformation from "./_components/ProductInformation";
import {
  CommentFilterType,
  ProductInterface,
  ProductItemInterface,
  ProductPageTabType,
} from "@/services/types/ProductInterface";
import Features from "./_components/Features";
import ProductSlider from "@/components/home/ProductSlider";
import AddAnswerModal from "./_components/comments/AddAnswerModal";
import { getProductApi } from "@/services/api/product/ProductApi";
import CountDown from "@/components/CountDown";
import { Suspense } from "react";
import Relatives from "./_components/Relatives";

interface PropsInterface {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    tab?: ProductPageTabType;
    filter?: CommentFilterType;
    question?: string;
    color?: string;
  }>;
}

const ProductPage = async ({ params, searchParams }: PropsInterface) => {
  const { slug } = await params;
  const queries = await searchParams;
  const tab = queries.tab ?? "attributes";
  const commentFilter = queries.filter ?? "comments";
  const selectedQuestion = queries.question;
  const product: ProductInterface = await getProductApi(slug);
  const productId = product.id;
  const productItems = product?.items ?? [];
  const mainItem: ProductItemInterface | undefined = productItems.find(
    (item) => item.is_main,
  );
  const selectedItem = queries.color
    ? productItems.find((item) => String(item.id) == queries.color)
    : mainItem;
  const selectedItemImage = selectedItem?.media.main;
  const breadcrumbItems = product?.bread_crumb ?? [];
  const attributes = product?.attributes ?? [];
  const mainAttributes = attributes.filter((attr) => attr.is_main);
  console.log("product id", product.id);
  return (
    <>
      {/* Special Section */}
      <div className="flex justify-center min-w-3 min-h-13.5 px-2 md:px-5 md:justify-between">
        {selectedItem?.special_info?.to_expire_in_timestamp && (
          <div className="flex items-center justify-center gap-2.5 p-5 rounded-b-[10px] bg-main-trinity text-text-white">
            <span className="font-medium text-lg leading-[49%]">
              Special sale
            </span>
            <CountDown
              className="font-medium text-md leading-[79%] tracking-[0.01em]"
              targetDate={
                selectedItem?.special_info.to_expire_in_timestamp * 1000
              }
            />
          </div>
        )}
      </div>
      {/* Breadcrump Section */}
      <div className="flex gap-0.5 items-center px-2 md:px-5 overflow-x-scroll hide-scrollbar motion-safe:scroll-smooth">
        {breadcrumbItems.map((item, i) => {
          const isLast = breadcrumbItems.length - 1 == i;
          return (
            <Fragment key={i}>
              {!isLast ? (
                <div className="flex items-center justify-center gap-0.5">
                  <Link
                    href={item.link}
                    className="font-normal text-sm leading-[110%] text-text-black text-nowrap"
                  >
                    {item.name}
                  </Link>
                  <span className="hidden md:block">
                    <OutlineArrowRightIcon />
                  </span>
                  <span className="block md:hidden">\</span>
                </div>
              ) : (
                <span className="font-medium text-sm leading-[102%] text-main-trinity text-nowrap">
                  {item.name}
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
        <ProductGallerys
          selectedImage={selectedItemImage}
          productItems={productItems}
          mainItem={mainItem}
          gallery={product?.media.gallery ?? []}
          ProductName={product.name_en}
        />
        <ProductSummaryInformation
          selectedItem={selectedItem}
          productItems={productItems}
          ProductName={product.name_en}
          queries={queries}
          mainAttributes={mainAttributes}
        />
        <ProductBasket product={product} selectedItem={selectedItem} />
      </div>
      {/* Features Section  */}
      <Features features={product.features} ProductName={product.name_en} />
      {/* Main Information */}
      <ProductInformation
        queries={queries}
        tab={tab}
        commentFilter={commentFilter}
        product={product}
      />
      {/* TODO: add loading for fallback in suspence */}
      {productId && (
        <Suspense fallback={<div>loading...</div>}>
          <Relatives productId={productId} />
        </Suspense>
      )}
      {selectedQuestion && (
        <Suspense fallback={<div>loading...</div>}>
          <AddAnswerModal selectedQuestionId={selectedQuestion} />
        </Suspense>
      )}
    </>
  );
};

export default ProductPage;
