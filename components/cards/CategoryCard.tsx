import { makeFileUrl } from "@/services/helpers";
import { CategoryInterface } from "@/services/types/HomeInterface";
import Image from "next/image";
import Link from "next/link";

interface PropsInterface {
  category: CategoryInterface;
}
const CategoryCard = ({ category }: PropsInterface) => {
  const mainImage = category.media.filter((m) => m.pivot.type == "MAIN")[0];
  return (
    <Link
      href={`categories/${category.slug}`}
      className="flex flex-col gap-2.5 p-5 items-center justify-center rounded-lg border border-body bg-white transition-shadow hover:shadow-2xl"
    >
      <div className="relative shrink-0 w-full h-20 md:h-31.75 pt-2.5">
        {/* TODO: set deafualt category Image in public images  */}
        <Image
          fill
          src={
            mainImage
              ? makeFileUrl(mainImage)
              : "/images/categoryDefaultImage.png"
          }
          alt="mobile"
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain"
        />
      </div>
      <h3 className="font-medium text-lg leading-[150%] text-text-black">
        {category.name}
      </h3>
    </Link>
  );
};

export default CategoryCard;
