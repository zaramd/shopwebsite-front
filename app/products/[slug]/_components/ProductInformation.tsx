import {
  CommentFilterType,
  ProductPageTabType,
} from "@/services/types/ProductInterface";
import ProductInformationHeader from "./ProductInformationHeader";
import ProductAttributes from "./attributes/ProductAttributes";
import Introduction from "./Introduction";
import { SearchParamsType } from "@/services/types";
import Articles from "./articles/Articles";
import Comments from "./comments/Comments";

interface PropsInterface {
  tab: ProductPageTabType;
  commentFilter: CommentFilterType;
  queries: SearchParamsType;
}

const ProductInformation = async ({
  tab,
  commentFilter,
  queries,
}: PropsInterface) => {
  return (
    <div className="flex flex-col gap-5 px-2 md:px-5">
      <ProductInformationHeader />
      {tab == "attributes" && <ProductAttributes />}
      {tab == "brief" && <Introduction />}
      {tab == "articles" && <Articles />}
      {tab == "comments" && (
        <Comments commentFilter={commentFilter} queries={queries} />
      )}
    </div>
  );
};

export default ProductInformation;
