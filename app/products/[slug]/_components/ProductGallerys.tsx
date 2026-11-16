"use client";
import CloseCircleIcon from "@/components/icons/CloseCircleIcon";
import ModalLayout from "@/components/layout/modal/ModalLayout";
import { MediaInterface } from "@/services/types";
import { ProductItemInterface } from "@/services/types/ProductInterface";
import Image from "next/image";
import { useEffect, useState } from "react";

interface PropsInterface {
  productItems: ProductItemInterface[] | [];
  mainItem?: ProductItemInterface;
  gallery: MediaInterface[] | [];
  ProductName: string;
  selectedImage?: MediaInterface;
}
// TODO: make this component to server component
const ProductGallerys = ({
  productItems,
  mainItem,
  gallery,
  ProductName,
  selectedImage,
}: PropsInterface) => {
  const [galleryIsOpen, setGalleryIsOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(
    selectedImage ?? mainItem?.media.main ?? null,
  );
  const mediaItems = productItems
    .map((item) => item.media.main)
    .concat(gallery);
  useEffect(
    () => setSelectedFile(selectedImage ?? mainItem?.media.main ?? null),
    [selectedImage],
  );
  const openModal = () => {
    setGalleryIsOpen(true);
  };
  return (
    <>
      <div className="flex flex-col-reverse gap-2.5 justify-center items-center md:flex-row md:justify-between">
        {/* Images  */}
        <div className="flex gap-1.25 md:flex-col">
          {mediaItems.slice(0, 5).map((item, i) => {
            const isLast = i == 4 || mediaItems.length - 1 == i;
            return (
              <button
                onClick={() => {
                  setSelectedFile(item);
                  if (isLast) openModal();
                }}
                key={item.id}
                type="button"
                className={`relative w-21.25 h-21.25 rounded-[10px] p-1.5 border-2  
                ${item.id === selectedFile?.id ? "border-main-secondary" : "border-body"}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.file}
                    fill
                    alt={ProductName}
                    className="w-full h-auto object-contain"
                  />
                </div>
                {isLast && (
                  <div
                    className="absolute top-0 left-0 w-full h-full flex gap-1.5 items-center justify-center rounded-[10px] backdrop-blur-xs
             bg-[linear-gradient(224.29deg,rgba(255,255,255,0.4)_3.9%,rgba(255,255,255,0.3)_98.83%)]"
                  >
                    <div className="w-2 h-2 bg-text-black rounded-full"></div>
                    <div className="w-2 h-2 bg-text-black rounded-full"></div>
                    <div className="w-2 h-2 bg-text-black rounded-full"></div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={openModal}
          className="w-full h-62.5 md:h-fit relative flex items-center justify-center"
        >
          <Image
            src={selectedFile?.file ?? "/images/image1.png"}
            width={298}
            height={355}
            alt={ProductName}
            className="w-50 md:w-full h-auto md:max-h-88.75 object-contain"
          />
        </button>
      </div>
      {/* Modal Gallery  */}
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
          {/* selected Image  */}
          <div className="flex-1 flex flex-col gap-2.5 items-center justify-center">
            <div className="w-full aspect-4/3 md:aspect-30/8 relative rounded-[10px]">
              <Image
                src={selectedFile?.file ?? "/images/image1.png"}
                fill
                alt={ProductName}
                sizes="(max-width:768px) 100vw, 100vw"
                className="w-full h-auto object-contain rounded-[10px]"
              />
            </div>
            <div className="w-full overflow-x-scroll hide-scrollbar">
              <div className="flex gap-2.5 items-center justify-start  md:justify-center">
                {mediaItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedFile(item)}
                    className={`w-28 h-28 shrink-0 rounded-[10px] p-1.5 border-2 ${item.id === selectedFile?.id ? " border-main-secondary" : "border-body"}`}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={item.file}
                        fill
                        alt={ProductName}
                        className="w-full h-auto object-contain rounded-[10px]"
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
