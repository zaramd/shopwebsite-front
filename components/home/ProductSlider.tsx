import { EmblaOptionsType } from "embla-carousel";
import OutlineArrowRightIcon from "../icons/OutlineArrowRightIcon";
import EmblaCarousel from "../slider/EmblaCarousel";
import ProductCard from "../cards/ProductCard";
import { ProductSummaryInterface } from "@/services/types/ProductInterface";
import Link from "next/link";

type bgType = "bg-white" | "bg-body";
interface PropsInterface {
  title: string;
  products: ProductSummaryInterface[];
  bg?: bgType;
}

const ProductSlider = ({
  products,
  title,
  bg = "bg-white",
}: PropsInterface) => {
  const options: EmblaOptionsType = { dragFree: true, loop: false };

  return (
    <div className="container">
      <div
        className={`relative w-full overflow-hidden flex gap-2.5 pb-3.75 pt-12.5 rounded-xl px-5 ${bg}`}
      >
        <div className="absolute top-0 left-0 translate-y-[-50%] translate-x-[-20%] py-1.25 pt-13 pr-5 pl-15 bg-main-secondary rounded-[40px]">
          <span className="font-medium text-lg leading-[100%] text-white">
            {title}
          </span>
        </div>
        <div
          className="absolute top-0 right-0 bg-main-trinity w-[60%] md:w-[40%] h-80 pointer-events-none"
          style={{
            maskImage: "url('/images/topSplash.svg')",
            WebkitMaskImage: "url('/images/topSplash.svg')",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            maskPosition: "top right",
          }}
        />
        <div
          className="absolute bottom-0 left-0 bg-main-trinity w-[60%] md:w-[40%] h-80 pointer-events-none"
          style={{
            maskImage: "url('/images/bottomSplash.svg')",
            WebkitMaskImage: "url('/images/bottomSplash.svg')",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            maskPosition: "bottom",
          }}
        />
        {/* Veiw All section */}
        <Link
          href="/"
          className="absolute top-0 right-0 flex items-center justify-end gap-2.5 p-2.5 text-white"
        >
          <span className="font-medium text-lg leading-[106%]">View all</span>
          <OutlineArrowRightIcon />
        </Link>
        {!!products.length ? (
          <EmblaCarousel options={options} showNexPrevBtn={!!products.length}>
            {products.map((product) => (
              <div key={product.id} className="embla__slide">
                <div className="embla__slide__number">
                  <ProductCard product={product} bg={bg} />
                </div>
              </div>
            ))}
          </EmblaCarousel>
        ) : (
          <div className="w-full">
            <div className="min-h-[20vh] flex items-center justify-center">
              <span> No Product Founded!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSlider;
