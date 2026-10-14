import Banner from "@/components/home/banner/Banner";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col content-start">
      {/* banner part  */}
      <Banner />
    </div>
  );
}
