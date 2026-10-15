import CategoryCard from "../cards/CategoryCard";

const Categories = () => {
  return (
    <div className="container ">
      <div className="grid  grid-cols-1 gap-2.5 flex-wrap py-8 items-center justify-center md:grid-cols-4 md:gap-7.5">
        {Array.from({ length: 8 }, (_, i) => (
          <CategoryCard key={i} showLaptop={i % 2 == 0} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
