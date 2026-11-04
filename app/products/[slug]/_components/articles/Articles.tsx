import ArticleCard from "./ArticleCard";

const Articles = () => {
  return (
    <div className="relative w-full bg-body rounded-md p-5 pt-15 overflow-hidden">
      <div className="absolute z-1 top-[-1%] left-[-2%] rounded-[40px] pb-1.25 pt-6 pr-5 pl-10 bg-main-secondary">
        <span className="font-medium text-lg leading-[100%] text-body">
          Product articles and news
        </span>
      </div>
      <div className="grid md:grid-cols-4 gap-5 max-h-200 overflow-y-scroll hide-scrollbar">
        {Array.from({ length: 18 }, (_, i) => (
          <ArticleCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default Articles;
