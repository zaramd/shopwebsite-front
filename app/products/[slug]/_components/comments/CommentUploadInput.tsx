import OutlineAddIcon from "@/components/icons/OutlineAddIcon";
import Image from "next/image";
import React, { useRef } from "react";

const CommentUploadInput = () => {
  const ref = useRef<HTMLInputElement>(null);

  const deletePhoto = (id: number) => {};
  const uploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(e.target.files?.[0]);
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="w-fit flex flex-col gap-2.5 items-center justify-center p-2.5 border border-dashed border-text-black rounded-md"
      >
        <OutlineAddIcon />
        <input ref={ref} type="file" onChange={uploadFile} className="hidden" />
        <span className="font-normal text-[10px] leading-[100%] text-text-black">
          Add Media
        </span>
      </button>
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={i}
          className="w-18.25 h-18.25 relative rounded-md overflow-hidden border-2 border-gray-300 "
        >
          <button
            onClick={() => deletePhoto(i)}
            type="button"
            className="absolute flex items-center justify-center w-4.5 h-4.5 bg-red rounded-br-md top-0 left-0"
          >
            <div className="w-2.5 h-0.5 bg-white rounded-xs" />
          </button>
          <Image
            src={`/images/image2.png`}
            width={73}
            height={73}
            alt="t"
            className="w-full h-auto object-cover rounded-md"
          />
        </div>
      ))}
    </div>
  );
};

export default CommentUploadInput;
