import {
  CommentFilterType,
  ProductPageTabType,
} from "@/services/types/ProductInterface";
import ProductInformationHeader from "./ProductInformationHeader";
import ProductAttributes from "./ProductAttributes";
import Introduction from "./Introduction";
import Articles from "./Articles";
import Comments from "./Comments";
import { SearchParamsType } from "@/services/types";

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
