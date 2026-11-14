import EmblaCarousel from "@/components/slider/EmblaCarousel";
import ProductCard from "../../cards/ProductCard";
import OutlineArrowRightIcon from "../../icons/OutlineArrowRightIcon";
import { EmblaOptionsType } from "embla-carousel";
import { ProductSummaryInterface } from "@/services/types/ProductInterface";

interface PropsInterface {
  products: ProductSummaryInterface[];
}
const options: EmblaOptionsType = { dragFree: true, loop: false };

const SpecialSales = ({ products }: PropsInterface) => {
  return (
    <div className="relative w-full bg-main-primary py-8 overflow-hidden">
      <div
        className="absolute z-10 bottom-0 right-[-10%] lg:right-0 xl:right-[2%] bg-main-secondary w-[20%] h-80 pointer-events-none hidden md:block"
        style={{
          maskImage: "url('/images/SpecialSalesBottomSplash.svg')",
          WebkitMaskImage: "url('/images/SpecialSalesBottomSplash.svg')",
          maskRepeat: "no-repeat",
          maskSize: "contain",
          maskPosition: "bottom",
        }}
      />
      <div
        className="absolute z-10 top-0 left-[5%] bg-main-secondary w-[30%] h-80 pointer-events-none hidden md:block"
        style={{
          maskImage: "url('/images/specialSalesTopRightSplash.svg')",
          WebkitMaskImage: "url('/images/specialSalesTopRightSplash.svg')",
          maskRepeat: "no-repeat",
          maskSize: "contain",
          maskPosition: "top",
        }}
      />
      <div className="absolute z-12 top-0 left-[13%] xl:left-[20%] w-[30%] h-40 pointer-events-none hidden md:block pt-2">
        <span className="font-bold text-md lg:text-3xl leading-[120%] text-white ">
          Daily Discounts
        </span>
      </div>
      <div
        className="absolute z-11 top-0 left-[0%] bg-main-secondary w-[15%] h-120 pointer-events-none hidden md:block"
        style={{
          maskImage: "url('/images/specialSalesTopSplash.svg')",
          WebkitMaskImage: "url('/images/specialSalesTopSplash.svg')",
          maskRepeat: "no-repeat",
          maskSize: "contain",
          maskPosition: "top",
        }}
      />
      <div className="container">
        <div className="flex flex-col gap-2.5 py-3.75 bg-white rounded-xl px-5">
          {/* Veiw All section */}
          <button
            type="button"
            className="flex items-center justify-end gap-2.5"
          >
            <span className="font-medium text-lg leading-[106%] text-text-black">
              View all
            </span>
            <OutlineArrowRightIcon />
          </button>
          <EmblaCarousel options={options}>
            {products.map((product) => (
              <div key={product.id} className="embla__slide">
                <div className="embla__slide__number">
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </EmblaCarousel>
        </div>
      </div>
    </div>
  );
};

export default SpecialSales;
