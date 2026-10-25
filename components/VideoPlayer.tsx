"use client";

import PlayIcon from "@/components/icons/PlayIcon";
import { useRef, useState } from "react";

interface PropsInterface {
  src: string;
  poster: string;
}

const VideoPlayer = ({ src, poster }: PropsInterface) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };
  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="metadata"
        muted
        playsInline
        controls
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-auto object-contain"
      />
      {!isPlaying && (
        <button
          onClick={toggle}
          className="absolute top-[50%] left-[50%] translate-y-[-50%] translate-x-[-50%] flex h-10.5 w-10.5 rounded-full
             items-center justify-center transition-shadow bg-white hover:inset-shadow-2xs"
        >
          <PlayIcon />
        </button>
      )}
    </>
  );
};

export default VideoPlayer;
