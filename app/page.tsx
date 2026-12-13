import Categories from "@/components/home/Categories";
import Features from "@/components/home/Features";
import HomeSlider from "@/components/home/homeSlider/HomeSlider";
import ProductSlider from "@/components/home/ProductSlider";
import SpecialSales from "@/components/home/specialSales/SpecialSales";
import { getHomeApi } from "@/services/api/home/HomeApi";
import { Fragment } from "react";

export default async function Home() {
  const homeItems = await getHomeApi();
  return (
    <div className="flex flex-col content-start">
      {homeItems.map((homeItem, i) => (
        <Fragment key={i}>
          {homeItem.type === "HOME_SLIDER" && homeItem.data.items.length && (
            <HomeSlider homeSliderData={homeItem} />
          )}
          {homeItem.type === "FEATURES" && homeItem.data.length && (
            <Features featureItems={homeItem} />
          )}
          {homeItem.type === "SPECIAL_SALE" && homeItem.data.length && (
            <SpecialSales products={homeItem.data} />
          )}
          {homeItem.type === "CATEGORY_GROUP" &&
            homeItem.data.categories.length && (
              <Categories categories={homeItem.data.categories} />
            )}
            {homeItem.type === "MOST_SOLD" && !!homeItem.data.length && (
              <ProductSlider title=" Best Sellers" products={homeItem.data} />
            )}
          {homeItem.type === "MOST_VIEWED" && (
            <ProductSlider title="Most Viewed" products={homeItem.data} />
          )}

          {/* TODO: Implement FILTER_GROUP  */}
          {/* TODO: Implement BANNER_NORMAL  */}
          {/* TODO: Implement BANNER_GROUP  */}
          {/* TODO: Implement LATEST_BLOG  */}
          {/* TODO: Implement ANNOUNCEMENT  */}
        </Fragment>
      ))}
    </div>
  );
}
