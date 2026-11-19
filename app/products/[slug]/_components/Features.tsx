import OutlineShieldTickIcon from "@/components/icons/OutlineShieldTickIcon";
import { FeatureInterface } from "@/services/types/ProductInterface";
import Image from "next/image";

interface PropsInterface {
  features: FeatureInterface[] | [];
  ProductName: string;
}
const Features = ({ features, ProductName }: PropsInterface) => {
  return (
    <div className="flex items-center justify-start md:justify-center gap-8 py-4.5 bg-body overflow-y-scroll hide-scrollbar motion-safe:scroll-smooth">
      {features.map((feature) => (
        <div
          key={feature.id}
          className="flex items-center justify-center gap-1 text-text-black"
        >
          <div className="relative w-6 h-6 rounded-[10px] border-2 overflow-hidden">
            <Image
              src={feature.media.icon.file}
              width={24}
              height={24}
              alt={`${ProductName}`}
              className="w-full h-auto object-contain"
            />
          </div>
          <span className="font-normal text-sm leading-[146%] text-nowrap">
            {feature.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Features;
