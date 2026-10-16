import React, {
  ComponentPropsWithRef,
  useCallback,
  useEffect,
  useState,
} from "react";
import { EmblaCarouselType } from "embla-carousel";
import ArrowCircleRightIcon from "../icons/ArrowCircleRightIcon";

type UsePrevNextButtonsType = {
  prevBtnDisabled: boolean;
  nextBtnDisabled: boolean;
  onPrevButtonClick: () => void;
  onNextButtonClick: () => void;
};

const usePrevNextButtons = (
  emblaApi: EmblaCarouselType | undefined,
): UsePrevNextButtonsType => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onPrevButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const onNextButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  };
};

export default usePrevNextButtons;

type PropType = ComponentPropsWithRef<"button">;

export const PrevButton = (props: PropType) => {
  const { children, disabled, ...restProps } = props;

  return (
    <button
      className="w-10 h-12.5 flex items-center justify-center p-2 transition-all bg-body rounded-r-full ml-2.5 hover:bg-[#aed7e9] hover:shadow-2xl"
      type="button"
      {...restProps}
    >
      <span className="rotate-180 text-main-secondary">
        <ArrowCircleRightIcon />
      </span>
      {children}
    </button>
  );
};

export const NextButton = (props: PropType) => {
  const { children, disabled, ...restProps } = props;

  return (
    <button
      className="w-10 h-12.5 flex items-center justify-center p-2 transition-all bg-body rounded-l-full mr-2.5 hover:bg-[#aed7e9] hover:shadow-2xl"
      type="button"
      {...restProps}
    >
      <div className=" text-main-secondary">
        <ArrowCircleRightIcon />
      </div>
      {children}
    </button>
  );
};
