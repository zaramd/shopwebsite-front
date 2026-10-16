"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ReactNode } from "react";
import { EmblaOptionsType } from "embla-carousel";

interface PropsInterface {
  children: ReactNode;
  options?: EmblaOptionsType;
}
const SpecialSalesSlider = ({ children, options }: PropsInterface) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">{children}</div>
      </div>

      <button className="embla__prev" onClick={goToPrev}>
        Scroll to prev
      </button>
      <button className="embla__next" onClick={goToNext}>
        Scroll to next
      </button>
    </div>
  );
};

export default SpecialSalesSlider;
