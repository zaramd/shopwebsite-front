import LoadingSpinIcon from "@/components/icons/LoadingSpinIcon";
import OutlineAddIcon from "@/components/icons/OutlineAddIcon";
import { uploadFileApi } from "@/services/api/file/FileApi";
import { showApiErrors } from "@/services/api/showApiErrors";
import { MediaInterface } from "@/services/types";
import { useField } from "formik";
import Image from "next/image";
import React, { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

const CommentUploadInput = () => {
  const [, , helper] = useField("media_ids");
  const [isPending, startTransaction] = useTransition();
  const ref = useRef<HTMLInputElement>(null);
  const [medias, setMedias] = useState<MediaInterface[]>([]);
  const allowedVideo = ["video/mp4", "video/mov", "video/m4v"];
  const allowedPhoto = ["image/jpeg", "image/png", "image/webp"];
  const videos = medias.filter((v) => allowedVideo.includes(v.mime_type));
  const photos = medias.filter((v) => allowedVideo.includes(v.mime_type));

  const deletePhoto = (id: number) => {
    const updatedValue = medias.filter((m) => m.id !== id);
    setMedias(updatedValue);
    helper.setValue(updatedValue.map((m) => m.id));
  };

  const uploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedFiles = allowedPhoto.concat(allowedVideo);
    const isPhoto = allowedPhoto.includes(file.type);
    const isVideo = allowedVideo.includes(file.type);

    if (videos.length >= 2) {
      toast.error("");
      return;
    }
    if (photos.length >= 5) {
      toast.error("");
      return;
    }
    if (!allowedFiles.includes(file.type)) {
      toast.error(`allowed files ${allowedFiles.join(",")}`);
      return;
    }
    // 15mb for photo
    if (isPhoto && file.size > 15 * 1024 * 1024) {
      toast.error(`Photo soll nich mehr 15mg sein`);
      return;
    }
    // 100mb
    if (isVideo && file.size > 100 * 1024 * 1024) {
      toast.error(`video soll nich mehr 15mg sein`);
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    startTransaction(async () => {
      const response = await uploadFileApi(formData);
      if (response.success) {
        const updatedMedias = [...medias, response.data.media];
        setMedias(updatedMedias);
        helper.setValue(updatedMedias.map((m) => m.id));
      }
      showApiErrors(response);
    });
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        disabled={isPending}
        onClick={() => ref.current?.click()}
        className="relative w-fit flex flex-col gap-2.5 items-center justify-center p-2.5 border border-dashed border-text-black rounded-md disabled:cursor-not-allowed!"
      >
        {isPending && <LoadingSpinIcon className="text-gray-400" size={30} />}

        <OutlineAddIcon />
        <input
          ref={ref}
          type="file"
          onChange={uploadFile}
          className="hidden"
          accept=".jpg,.jpeg,.png,.mp4,.mov,.m4v"
        />
        <span className="font-normal text-[10px] leading-[100%] text-text-black">
          Add Media
        </span>
      </button>
      {medias.map((media) => {
        const isVideo = allowedVideo.includes(media.mime_type);
        return (
          <div
            key={media.id}
            className="w-18.25 h-18.25 relative rounded-md overflow-hidden border-2 border-gray-300 "
          >
            <button
              onClick={() => deletePhoto(media.id)}
              type="button"
              className="absolute flex items-center justify-center w-4.5 h-4.5 bg-red rounded-br-md top-0 left-0"
            >
              <div className="w-2.5 h-0.5 bg-white rounded-xs" />
            </button>
            {isVideo ? (
              <>
                <video
                  src={`${media.file}#t=0.1`}
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-contain"
                />
                <span className="pointer-events-none absolute top-[50%] left-[50%] translate-y-[-50%] translate-x-[-50%] flex h-7 w-7 items-center justify-center rounded-full bg-gray-60/60 text-xs text-white">
                  ▶
                </span>
              </>
            ) : (
              <Image
                src={media.file}
                width={73}
                height={73}
                alt="t"
                className="w-full h-full object-cover rounded-md"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CommentUploadInput;
