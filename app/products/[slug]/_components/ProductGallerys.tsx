"use client";
import CloseCircleIcon from "@/components/icons/CloseCircleIcon";
import ModalLayout from "@/components/layout/modal/ModalLayout";
import Image from "next/image";
import { useState } from "react";

const ProductGallerys = () => {
  const [galleryIsOpen, setGalleryIsOpen] = useState(false);
  return (
    <>
      <div className="flex flex-col-reverse gap-2.5 justify-center items-center md:flex-row md:justify-between ">
        <div className="flex gap-1.25 md:flex-col">
          {/* selected Image  */}
          <button
            type="button"
            className="w-21.25 h-21.25 rounded-[10px] p-1.5 border-2 border-main-secondary"
          >
            <div className="relative w-full h-full">
              <Image
                src="/images/image1.png"
                fill
                alt="name"
                className="w-full h-auto object-contain"
              />
            </div>
          </button>
          <button className="w-21.25 h-21.25 rounded-[10px] p-1.5 border-2 border-body">
            <div className="relative w-full h-full">
              <Image
                src="/images/image1.png"
                fill
                alt="name"
                className="w-full h-auto object-contain"
              />
            </div>
          </button>
          <button className="w-21.25 h-21.25 rounded-[10px] p-1.5 border-2 border-body">
            <div className="relative w-full h-full">
              <Image
                src="/images/image1.png"
                fill
                alt="name"
                className="w-full h-auto object-contain"
              />
            </div>
          </button>
          {/* Last Image  */}
          <button
            type="button"
            onClick={() => setGalleryIsOpen(true)}
            className="relative w-21.25 h-21.25 rounded-[10px] p-1.5 border-2 border-body"
          >
            <div className="relative w-full h-full">
              <Image
                src="/images/image1.png"
                fill
                alt="name"
                className="w-full h-auto object-contain"
              />
            </div>
            <div
              className="absolute top-0 left-0 w-full h-full flex gap-1.5 items-center justify-center rounded-[10px] backdrop-blur-xs
             bg-[linear-gradient(224.29deg,rgba(255,255,255,0.4)_3.9%,rgba(255,255,255,0.3)_98.83%)]"
            >
              <div className="w-2 h-2 bg-text-black rounded-full"></div>
              <div className="w-2 h-2 bg-text-black rounded-full"></div>
              <div className="w-2 h-2 bg-text-black rounded-full"></div>
            </div>
          </button>
        </div>
        <div className="w-full h-62.5 md:h-fit relative flex items-center justify-center">
          <Image
            src="/images/image1.png"
           width={298}
           height={355}
            alt="name"
            className="w-[200px] md:w-full h-auto md:max-h-[355px] object-contain"
          />
        </div>
      </div>
      <ModalLayout
        isOpen={galleryIsOpen}
        onClose={() => setGalleryIsOpen(false)}
      >
        <div className="flex flex-col w-screen h-screen pt-15 md:pt-5 px-2">
          {/* Close btn  */}
          <div className="flex justify-end">
            <button
              onClick={() => setGalleryIsOpen(false)}
              className="rounded-full bg-white text-main-primary transition-all hover:bg-gray-200 hover:text-main-secondary"
            >
              <CloseCircleIcon />
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-2.5 items-center justify-center">
            <div className="w-full aspect-4/3 md:aspect-30/8 relative">
              <Image
                src="/images/image1.png"
                fill
                alt="name"
                sizes="(max-width:768px) 100vw, 100vw"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="w-full overflow-x-scroll hide-scrollbar">
              <div className="flex gap-2.5 items-center justify-start  md:justify-center">
                <button
                  type="button"
                  className="w-28 h-28 shrink-0 rounded-[10px] p-1.5 border-2 border-main-secondary"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/image1.png"
                      fill
                      alt="name"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </button>
                {Array.from({ length: 8 }, (_, i) => (
                  <button
                    key={i}
                    className="w-28 h-28 shrink-0 rounded-[10px] p-1.5 border-2 border-body"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src="/images/image1.png"
                        fill
                        alt="name"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ModalLayout>
    </>
  );
};

export default ProductGallerys;
