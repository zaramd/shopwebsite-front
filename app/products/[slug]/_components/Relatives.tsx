import ProductSlider from "@/components/home/ProductSlider";
import { getProductRelativesApi } from "@/services/api/product/ProductApi";

interface PropsInterface {
  productId: number;
}
const Relatives = async ({ productId }: PropsInterface) => {
  const products = await getProductRelativesApi(productId);
  return (
    <ProductSlider title="Related products" products={products} bg="bg-body" />
  );
};

export default Relatives;
