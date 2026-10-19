import localFont from "next/font/local";

export const audioWide = localFont({
  src: "../assets/fonts/Audiowide-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--next-font-audiowide",
  display: "swap",
  preload: false,
});

export const jost = localFont({
  src: [
    {
      path: "../assets/fonts/Jost-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/Jost-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--next-font-jost",
  display: "swap",
});
