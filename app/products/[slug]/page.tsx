"use server";
import OutlineArrowRightIcon from "@/components/icons/OutlineArrowRightIcon";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import ProductGallerys from "./_components/ProductGallerys";
import ProductSummaryInformation from "./_components/ProductSummaryInformation";
import ProductBasket from "./_components/basketSection/ProductBasket";
import ProductInformation from "./_components/information/ProductInformation";
import {
  CommentFilterType,
  ProductInterface,
  ProductItemInterface,
  ProductPageTabType,
} from "@/services/types/ProductInterface";
import Features from "./_components/Features";
import { getProductApi } from "@/services/api/product/ProductApi";
import { Suspense } from "react";
import Relatives from "./_components/Relatives";
import { ProductProvider } from "@/services/context/ProductContext";
import SpecialInfo from "./_components/SpecialInfo";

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
  const product: ProductInterface = await getProductApi(slug);
  const productId = product.id;
  const productItems = product?.items ?? [];
  const productItemsContext = productItems.map((item) => {
    return {
      id: item.id,
      guarantee: item.guarantee.name,
      special_info: item.special_info,
      media: item.media.main,
      has_discount: !!item.has_discount,
      price_prettified: item.price_prettified,
      discounted_prettified: item.discounted_prettified,
      max_cart_qty: item.max_cart_qty,
      stock: item.stock,
    };
  });
  const mainItem: ProductItemInterface | undefined =
    productItems.find((item) => item.is_main) ?? productItems[0];
  const breadcrumbItems = product?.bread_crumb ?? [];
  const attributes = product?.attributes ?? [];
  const mainAttributes = attributes.filter((attr) => attr.is_main);
  console.log("product id", product.id);

  return (
    <ProductProvider
      productItems={productItemsContext}
      initialItemId={Number(queries.color) ?? mainItem.id}
    >
      {/* Special Section */}
      <SpecialInfo />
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
          productItems={productItems}
          gallery={product?.media.gallery ?? []}
          ProductName={product.name_en}
        />
        <ProductSummaryInformation
          productItems={productItems}
          ProductName={product.name_en}
          mainAttributes={mainAttributes}
        />
        <ProductBasket product={product} />
      </div>
      {/* Features Section  */}
      <Features features={product.features} ProductName={product.name_en} />
      {/* Main Information */}
      <ProductInformation
        queries={queries}
        commentFilter={commentFilter}
        product={product}
      />
      {/* TODO: add loading for fallback in suspence */}
      {productId && (
        <Suspense fallback={<div>loading...</div>}>
          <Relatives productId={productId} />
        </Suspense>
      )}
    </ProductProvider>
  );
};

export default ProductPage;
