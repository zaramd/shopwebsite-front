import OutlineArrowRightIcon from "@/components/icons/OutlineArrowRightIcon";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import ProductGallerys from "./_components/ProductGallerys";
import ProductSummaryInformation from "./_components/ProductSummaryInformation";
import ProductBasket from "./_components/ProductBasket";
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

interface PropsInterface {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    tab?: ProductPageTabType;
    filter?: CommentFilterType;
    question?: string;
  }>;
}

const ProductPage = async ({ params, searchParams }: PropsInterface) => {
  const { slug } = await params;
  const queries = await searchParams;
  const tab = queries.tab ?? "attributes";
  const commentFilter = queries.filter ?? "";
  const selectedQuestion = queries.question;

  const product: ProductInterface = await getProductApi(slug);
  const mainItem: ProductItemInterface | undefined = product?.items.find(
    (item) => item.is_main,
  );
  const breadcrumbItems = product?.bread_crumb ?? [];

  return (
    <>
      {/* Special Section */}
      {mainItem?.special_info.to_expire_in_timestamp && (
        <div className="flex justify-center px-2 md:px-5 md:justify-between">
          <div className="flex items-center justify-center gap-2.5 p-5 rounded-b-[10px] bg-main-trinity text-text-white">
            <span className="font-medium text-lg leading-[49%]">
              Special sale
            </span>
            <CountDown
              className="font-medium text-md leading-[79%] tracking-[0.01em]"
              targetDate={mainItem?.special_info.to_expire_in_timestamp * 1000}
            />
          </div>
        </div>
      )}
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
        <ProductGallerys />
        <ProductSummaryInformation />
        <ProductBasket />
      </div>
      {/* Features Section  */}
      <Features />

      {/* Main Information */}
      <ProductInformation
        queries={queries}
        tab={tab}
        commentFilter={commentFilter}
      />
      <ProductSlider title="Related products" products={[]} bg="bg-body" />
      {selectedQuestion && (
        <AddAnswerModal selectedQuestionId={selectedQuestion} />
      )}
    </>
  );
};

export default ProductPage;
