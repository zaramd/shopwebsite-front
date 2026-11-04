import Image from "next/image";
import Link from "next/link";

const ArticleCard = () => {
  return (
    <Link
      href="/"
      className="shrink-0 grid gap-2.5 rounded-md bg-white transition-shadow hover:shadow-2xl"
    >
      <div className="relative w-full rounded-md">
        <Image
          src="/images/image1.png"
          width={306}
          height={172}
          alt="article"
          className="object-cover w-full h-auto max-h-43"
        />
      </div>
      <div className="p-2.5 grid gap-2.5">
        <h3 className="font-medium text-lg leading-[81%] text-text-black">
          11t pro expert review
        </h3>
        <p className="font-normal text-sm leading-[178%] text-text-black">
          Since its launch, this mobile has challenged all flagships at an
          affordable price.
        </p>
      </div>
    </Link>
  );
};

export default ArticleCard;
