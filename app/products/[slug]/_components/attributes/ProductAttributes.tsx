import {
  ProductAttributeInterface,
  ProductInterface,
} from "@/services/types/ProductInterface";
import AttributeCard from "./AttributeCard";
import { Suspense } from "react";
import Sidebar from "./Sidebar";

interface PropsInterface {
  attributes: ProductAttributeInterface[] | [];
  product?: ProductInterface;
}

const ProductAttributes = async ({ attributes, product }: PropsInterface) => {
  const productName = product?.name_en ?? "";
  const productId = product?.id;

  return (
    <div className="grid md:grid-cols-3 gap-5 h-170">
      <div className="h-full col-span-2 flex flex-col gap-2.5 bg-body p-5 rounded-md overflow-y-scroll hide-scrollbar">
        {attributes.map((att) => (
          <AttributeCard
            key={att.id}
            attribute={att}
            productName={productName}
          />
        ))}
      </div>
      <div className="h-full flex flex-col gap-5 overflow-y-scroll hide-scrollbar">
        {productId && (
          <Suspense fallback={<div>loading....</div>}>
            <Sidebar productId={productId} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default ProductAttributes;
