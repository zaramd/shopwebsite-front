import Banner from "@/components/home/banner/Banner";
import Features from "@/components/home/Features";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col content-start">
      {/* Banner Section  */}
      <Banner />
      <Features />
    </div>
  );
}
