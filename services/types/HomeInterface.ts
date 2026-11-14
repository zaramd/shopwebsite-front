import { MediaInterface, OriginalMediaInterface } from ".";
import { ProductSummaryInterface } from "./ProductInterface";

type HomeItem =
  | BannerHeader
  | HomeSliderInterface
  | FeatureType
  | SpecialSale
  | Categories
  | MostSoldInterface
  | MostViewedInterface;

export interface HomeInterface {
  data: HomeItem[];
}

export type HomeType =
  | "BANNER_HEADER"
  | "BANNER_GROUP"
  | "FEATURES"
  | "HOME_SLIDER"
  | "CATEGORY_GROUP"
  | "FILTER_GROUP"
  | "LATEST_BLOG"
  | "ANNOUNCEMENT"
  | "SPECIAL_SALE"
  | "MOST_SOLD"
  | "MOST_VIEWED";

type BannerHeader = {
  type: "BANNER_HEADER";
  data: {
    id: number;
    name: string;
    link: string;
    media: OriginalMediaInterface[];
  };
};

type SliderAttribute = {
  id: number;
  slider_item_id: number;
  title: string;
  description: string;
  media: OriginalMediaInterface[];
};

type SliderItem = {
  id: number;
  slider_id: number;
  title: string;
  subtitle: string;
  title_color: string;
  subtitle_color: string;
  description: string;
  description_color: string;
  bg_color_one: string;
  bg_color_two: string;
  link: string;
  gradient: string;
  media: OriginalMediaInterface[];
  attributes: SliderAttribute[];
};

export interface HomeSliderInterface {
  type: "HOME_SLIDER";
  data: {
    id: number;
    name: string;
    duration: number;
    items: SliderItem[];
  };
}

export type FeatureType = {
  type: "FEATURES";
  data: {
    id: number;
    name: string;
    media: OriginalMediaInterface[];
  }[];
};

export type SpecialSale = {
  type: "SPECIAL_SALE";
  data: ProductSummaryInterface[];
};

type Categories = {
  type: "CATEGORY_GROUP";
  data: {
    id: number;
    name: string;
    categories: CategoryInterface[];
  };
};

export interface CategoryInterface {
  id: number;
  name: string;
  slug: string;
  media: OriginalMediaInterface[];
}

export interface MostSoldInterface {
  type: "MOST_SOLD";
  data: ProductSummaryInterface[];
}

export interface MostViewedInterface {
  type: "MOST_VIEWED";
  data: ProductSummaryInterface[];
}
