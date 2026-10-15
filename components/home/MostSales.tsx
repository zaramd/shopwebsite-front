import { EmblaOptionsType } from "embla-carousel";
import OutlineArrowRightIcon from "../icons/OutlineArrowRightIcon";
import EmblaCarousel from "../slider/EmblaCarousel";
import ProductCard from "../cards/ProductCard";

const MostSales = () => {
  const options: EmblaOptionsType = { dragFree: true, loop: false };

  return (
    <div className="container">
      <div className="relative overflow-hidden flex flex-col gap-2.5 pb-3.75 pt-12.5 bg-white rounded-xl px-5">
        <div className="absolute top-0 left-0 translate-y-[-50%] translate-x-[-20%] py-1.25 pt-13 pr-5 pl-15 bg-main-secondary rounded-[40px]">
          <span className="font-medium text-lg leading-[100%] text-white">
            Best Sellers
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
        <button
          type="button"
          className="absolute top-0 right-0 flex items-center justify-end gap-2.5"
        >
          <span className="font-medium text-lg leading-[106%] text-white">
            View all
          </span>
          <OutlineArrowRightIcon />
        </button>
        <EmblaCarousel options={options}>
          {Array.from({ length: 50 }, (_, i) => (
            <div key={i} className="embla__slide">
              <div className="embla__slide__number">
                <ProductCard showLaptop={i % 2 == 0} />
              </div>
            </div>
          ))}
        </EmblaCarousel>
      </div>
    </div>
  );
};

export default MostSales;
