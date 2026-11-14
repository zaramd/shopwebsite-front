"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ReactNode } from "react";
import { EmblaOptionsType } from "embla-carousel";
import usePrevNextButtons, {
  NextButton,
  PrevButton,
} from "./EmblaCarouselArrowBtn";

interface PropsInterface {
  children: ReactNode;
  options?: EmblaOptionsType;
  showNexPrevBtn?: boolean;
}
const EmblaCarousel = ({
  children,
  options,
  showNexPrevBtn = false,
}: PropsInterface) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <div className="embla relative">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">{children}</div>
      </div>

      {showNexPrevBtn && (
        <>
          <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 -translate-x-1/2">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
            />
          </div>
          <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 translate-x-1/2">
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default EmblaCarousel;
