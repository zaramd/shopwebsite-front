import Banner from "@/components/home/banner/Banner";
import Categories from "@/components/home/Categories";
import Features from "@/components/home/Features";
import MostSales from "@/components/home/MostSales";
import SpecialSales from "@/components/home/specialSales/SpecialSales";

export default function Home() {
  return (
    <div className="flex flex-col content-start">
      {/* Banner Section  */}
      <Banner />
      <Features />
      <SpecialSales />
      <Categories />
      <MostSales/>

    </div>
  );
}
