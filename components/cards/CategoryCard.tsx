import Image from "next/image";

interface PropsInterface {
  showLaptop: boolean;
}
const CategoryCard = ({ showLaptop }: PropsInterface) => {
  return (
    <button className="flex flex-col gap-2.5 p-5 items-center justify-center rounded-lg border border-body bg-white transition-shadow hover:shadow-2xl">
      <div className="relative shrink-0 w-full h-20 md:h-31.75 pt-2.5">
        <Image
          fill
          src={showLaptop ? "/images/laptop.png" : "/images/image.png"}
          alt="mobile"
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain"
        />
      </div>
      <h3 className="font-medium text-lg leading-[150%] text-text-black">
        Digital Goods
      </h3>
    </button>
  );
};

export default CategoryCard;
