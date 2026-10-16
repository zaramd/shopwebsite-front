"use client";
import ActionBtn from "../../btn/ActionBtn";
import Image from "next/image";
import ArrowLeftIcon from "../../icons/ArrowLeftIcon";
import ArrowRightIcon from "../../icons/ArrowRightIcon";
import BrokenSettingIcon from "../../icons/BrokenSettingIcon";
import CpuChargeIcon from "../../icons/CpuChargeIcon";
import OutlineRamIcon from "../../icons/OutlineRamIcon";
import BrokenMobileIcon from "../../icons/BrokenMobileIcon";
import { useState } from "react";

const heroSlides = [
  {
    id: 1,
    image: "/images/image.png",
    bgColor:
      "bg-[radial-gradient(55.79%_55.79%_at_50%_44.21%,#607160_0%,#414F3E_100%)]",
    bgIconColor: "bg-[#E9FFE8]",
    titleColor: "text-white",
    descriptionColor: "text-white",
    cpu: "Snapdragon™️ 888",
    ram: "8 GB + 256 GB",
    display: '6.67" AMOLED DotDisplay',
  },
  {
    id: 2,
    image: "/images/image.png",
    bgColor:
      "bg-[radial-gradient(55.79%_55.79%_at_50%_44.21%,#A17781_0%,#68464D_100%)]",
    bgIconColor: "bg-[#FBD7DC]",
    titleColor: "text-white",
    descriptionColor: "text-white",
    cpu: "Snapdragon™️ 888",
    ram: "8 GB + 256 GB",
    display: '6.67" AMOLED DotDisplay',
  },
  {
    id: 3,
    image: "/images/image.png",
    bgColor:
      "bg-[radial-gradient(55.79%_55.79%_at_50%_44.21%,#656567_0%,#262628_100%)]",
    bgIconColor: "bg-white",
    titleColor: "text-white",
    descriptionColor: "text-white",
    cpu: "Snapdragon™️ 888",
    ram: "8 GB + 256 GB",
    display: '6.67" AMOLED DotDisplay',
  },
];
const Banner = () => {
  const [index, setIndex] = useState<number>(0);
  const total = heroSlides.length;
  const [startX, setStartX] = useState<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => setStartX(e.touches[0].clientX);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX === null) return;
    const diff = e.changedTouches[0].clientX - startX;

    if (Math.abs(diff) > 50) {
      diff < 0 && index !== total - 1 && next();
      diff > 0 && index !== 0 && prev();
    }
    setStartX(null);
  };
  const next = () => {
    setIndex((i) => (i + 1) % total);
  };
  const prev = () => {
    setIndex((i) => (i - 1 + total) % total);
  };

  return (
    <section
      className="relative overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/*sliders*/}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {heroSlides.map((slide) => (
          <div key={slide.id} className="w-full shrink-0">
            <div className={` ${slide.bgColor}`}>
              <div className="container flex flex-col-reverse md:flex-row lg:grid gap-5 lg:grid-cols-2 md:justify-around pt-30  md:pt-[79px] pb-[59px] md:pb-60 lg:pt-[59px]">
                <div className="flex flex-col gap-5 items-center md:items-start mt-90 md:mt-0">
                  <h1 className={slide.titleColor}>
                    A Flag Above
                    <br />
                    the Flagships
                  </h1>
                  <p
                    className={`font-medium text-xl leading-[216%] text-center md:text-left ${slide.descriptionColor}`}
                  >
                    The Samsung Note 22 Ultra: Conquering the smartphone world
                    with a premium price tag for luxury enthusiasts.
                  </p>
                  <div className="flex items-center justify-center md:justify-start">
                    <ActionBtn label="View Product" />
                  </div>
                </div>
                <div className="relative w-full aspect-[900/700] md:aspect-[700/520] lg:aspect-[700/520]">
                  {/* <BGIcon /> */}
                  <div
                    className={`absolute inset-0 md:top-[-5%] md:left-[10%] w-full h-full ${slide.bgIconColor}`}
                    style={{
                      maskImage: "url('/images/bannerMobileBg.svg')",
                      WebkitMaskImage: "url('/images/bannerMobileBg.svg')",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                      maskPosition: "center",
                    }}
                  ></div>
                  {/* Top Flash  */}
                  <div
                    style={{
                      maskImage: "url('/images/bannerTopFlash.svg')",
                      WebkitMaskImage: "url('/images/bannerTopFlash.svg')",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                      maskPosition: "center",
                    }}
                    className={`absolute top-[70%] left-[5%] -rotate-90 w-33.75 h-28.5 -scale-x-100 md:top-[30%] md:left-0 md:rotate-0 ${slide.bgIconColor}`}
                  />
                  {/* Bottom Flash  */}
                  <div
                    style={{
                      maskImage: "url('/images/bannerBottomFlash.svg')",
                      WebkitMaskImage: "url('/images/bannerBottomFlash.svg')",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                      maskPosition: "center",
                    }}
                    className={`absolute bottom-[-15%] right-[5%] rotate-[-70deg] w-33.75 h-28.5 -scale-x-100 lg:top-[80%] lg:left-[8%] lg:rotate-0 ${slide.bgIconColor}`}
                  />

                  <Image
                    src={slide.image}
                    width={350}
                    height={361}
                    alt="mobile"
                    loading={index == 1 ? "eager" : "lazy"}
                    className="w-[55%] md:w-[47%] h-auto absolute top-[50%] left-[50%] md:left-[60%] translate-x-[-50%] translate-y-[-50%]"
                  />
                  {/* Introduction card  */}
                  <div
                    className="absolute bottom-0 left-[50%] translate-x-[-50%] translate-y-[130%] z-20 grid gap-2.5
                   px-5 pb-5 rounded-lg bg-white md:bottom-[10%] md:left-[-40%] md:translate-y-full md:translate-x-0 lg:translate-y-0 lg:bottom-[-8%] lg:left-[-50%]"
                  >
                    {/* Introduction section  */}
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => prev()}
                        title="prev"
                        className="pr-5 py-5 text-text-black"
                      >
                        <ArrowLeftIcon />
                      </button>
                      <div className="flex gap-2.5 items-center justify-center">
                        <BrokenSettingIcon />
                        <span className="font-medium text-md leading-[130%] text-text-black">
                          Product Introduction
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => next()}
                        aria-label="next"
                        title="next"
                        className="pl-5 py-5 text-text-black"
                      >
                        <ArrowRightIcon />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 items-center justify-center">
                      <div className="grid gap-2.5 p-2.5 rounded-md shadow-inner-soft ">
                        <div className="flex gap-2.5 items-center justify-start text-text-black">
                          <CpuChargeIcon />
                          <span className="font-normal text-sm leading-[75%]">
                            CPU
                          </span>
                        </div>
                        <span className="font-normal text-md leading-[164%] truncate">
                          {slide.cpu}
                        </span>
                      </div>
                      <div className="grid gap-2.5 p-2.5 rounded-md shadow-inner-soft ">
                        <div className="flex gap-2.5 items-center justify-start text-text-black">
                          <OutlineRamIcon />
                          <span className="font-normal text-sm leading-[75%]">
                            Ram
                          </span>
                        </div>
                        <span className="font-normal text-md leading-[164%] truncate">
                          {slide.ram}
                        </span>
                      </div>
                    </div>
                    <div className="grid gap-2.5 p-2.5 rounded-md shadow-inner-soft ">
                      <div className="flex gap-2.5 items-center justify-start text-text-black">
                        <BrokenMobileIcon />
                        <span className="font-normal text-sm leading-[75%]">
                          Display screen
                        </span>
                      </div>
                      <span className="font-normal text-md leading-[164%] truncate">
                        {slide.display}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Banner;
