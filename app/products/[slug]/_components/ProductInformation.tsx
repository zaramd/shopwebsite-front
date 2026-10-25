import { ProductPageTabType } from "@/services/types/ProductInterface";
import ProductInformationHeader from "./ProductInformationHeader";
import ProductAttributes from "./ProductAttributes";
import Introduction from "./Introduction";
import Articles from "./Articles";

interface PropsInterface {
  tab: ProductPageTabType;
}

const ProductInformation = async ({ tab }: PropsInterface) => {
  return (
    <div className="flex flex-col gap-5 px-2 md:px-5">
      <ProductInformationHeader />
      {tab == "attributes" && <ProductAttributes />}
      {tab == "brief" && <Introduction />}
      {tab == "articles" && <Articles />}
    </div>
  );
};

export default ProductInformation;
