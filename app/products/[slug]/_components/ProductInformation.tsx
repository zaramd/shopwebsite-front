import { ProductPageTabType } from "@/services/types/ProductInterface";
import ProductInformationHeader from "./ProductInformationHeader";
import ProductAttributes from "./ProductAttributes";

interface PropsInterface {
  tab: ProductPageTabType;
}

const ProductInformation = async ({ tab }: PropsInterface) => {
  return (
    <div className="flex flex-col gap-5 px-2 md:px-5">
      <ProductInformationHeader />
      <div className="h-170">
        {tab == "attributes" && <ProductAttributes />}
      </div>
    </div>
  );
};

export default ProductInformation;
