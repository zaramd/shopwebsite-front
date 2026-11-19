import { getProductArticlesApi } from "@/services/api/product/ProductApi";
import ArticleCard from "./ArticleCard";

interface PropsInterface {
  productId: number;
}
const Articles = async ({ productId }: PropsInterface) => {
  const articles = await getProductArticlesApi(productId);
  return articles.map((article) => (
    <ArticleCard key={article.id} article={article} />
  ));
};

export default Articles;
