import {
  CommentFilterType,
  ProductInterface,
} from "@/services/types/ProductInterface";
import ProductInformationHeader from "./ProductInformationHeader";
import ProductAttributes from "../attributes/ProductAttributes";
import Introduction from "../Introduction";
import { SearchParamsType } from "@/services/types";
import Articles from "../articles/Articles";
import { Suspense } from "react";
import CommentsSection from "../comments/CommentsSection";
import ProductTabWrapper from "./ProductTabWrapper";

interface PropsInterface {
  commentFilter: CommentFilterType;
  queries: SearchParamsType;
  product: ProductInterface | undefined;
}

const ProductInformation = async ({
  commentFilter,
  queries,
  product,
}: PropsInterface) => {
  const attributes = product?.attributes ?? [];

  return (
    <div className="flex flex-col gap-5 px-2 md:px-5">
      <ProductInformationHeader />
      <ProductTabWrapper tabValue="">
        <ProductAttributes attributes={attributes} product={product} />
      </ProductTabWrapper>
      <ProductTabWrapper tabValue="brief">
        <Introduction review={product?.review} />
      </ProductTabWrapper>
      <ProductTabWrapper tabValue="articles">
        <div className="relative w-full bg-body rounded-md p-5 pt-15 overflow-hidden">
          <div className="absolute z-1 top-[-1%] left-[-2%] rounded-[40px] pb-1.25 pt-5 pr-5 pl-10 bg-main-secondary">
            <span className="font-medium text-lg leading-[100%] text-body">
              Product articles and news
            </span>
          </div>
          <div className="grid md:grid-cols-4 gap-5 max-h-200 overflow-y-scroll hide-scrollbar">
            {/* TODO : loading for suspense fallback */}
            {!!product?.id && (
              <Suspense fallback={<div>Loading...</div>}>
                <Articles productId={product?.id} />
              </Suspense>
            )}
          </div>
        </div>
      </ProductTabWrapper>
      <ProductTabWrapper tabValue="comments">
        {!!product?.id && (
          <Suspense fallback={<div>loading...</div>}>
            <CommentsSection
              commentFilter={commentFilter}
              queries={queries}
              productId={product.id}
              productBreadCrumb={product.bread_crumb}
            />
          </Suspense>
        )}
      </ProductTabWrapper>
    </div>
  );
};

export default ProductInformation;
