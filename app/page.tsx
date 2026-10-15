import Banner from "@/components/home/banner/Banner";
import Features from "@/components/home/Features";
import SpecialSales from "@/components/home/specialSales/SpecialSales";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col content-start">
      {/* Banner Section  */}
      <Banner />
      <Features />
      <SpecialSales/>
    </div>
  );
}
