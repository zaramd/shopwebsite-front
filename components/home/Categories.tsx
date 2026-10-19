import { CategoryInterface } from "@/services/types/HomeInterface";
import CategoryCard from "../cards/CategoryCard";

interface PropsInterface {
  categories: CategoryInterface[];
}

const Categories = ({ categories }: PropsInterface) => {
  return (
    <div className="container ">
      <div className="grid grid-cols-1 gap-2.5 flex-wrap py-8 items-center justify-center md:grid-cols-4 md:gap-7.5">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
