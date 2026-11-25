import { ProductSidebarInterface } from "@/services/types/ProductInterface";
import Image from "next/image";
import Link from "next/link";
interface PropsInterface {
  article: ProductSidebarInterface;
}
const ArticleCard = ({ article }: PropsInterface) => {
  return (
    <Link
      target="_blank"
      href={article.link}
      className="shrink-0 grid gap-2.5 rounded-md bg-white transition-shadow hover:shadow-2xl"
    >
      <div className="relative w-full rounded-md">
        <Image
          src={article.poster_file}
          width={306}
          height={172}
          alt={article.title}
          className="object-contain w-full h-auto max-h-43"
        />
      </div>
      <div className="p-2.5 grid gap-2.5">
        <h3 className="font-medium text-lg leading-[81%] text-text-black">
          {article.title}
        </h3>
        <p className="font-normal text-sm leading-[178%] text-text-black line-clamp-2">
          {article.summary}
        </p>
      </div>
    </Link>
  );
};

export default ArticleCard;
