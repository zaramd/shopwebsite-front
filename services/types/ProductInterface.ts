import { BackBoolean, MediaInterface } from ".";

export interface ProductSummaryInterface {
  id: number;
  name_en: string;
  slug: string;
  price: number;
  price_prettified: string;
  has_discount: BackBoolean;
  discount_type: DiscountType;
  discount_in_percent: number;
  discount_in_amount: number;
  discounted: number;
  discounted_prettified: string;
  is_special: BackBoolean;
  special: SpecialInterface | null;
  main_image: MediaInterface;
  main_attributes: SpecialSaleItemAttribute[];
}

interface SpecialSaleItemAttribute {
  name: string;
  content: string;
  value: string;
  summary_en: string;
  value_prettified: string;
  summary_en_prettified: string;
  media: {
    icon: MediaInterface;
  };
}

interface SpecialInterface {
  name: string;
  to_expire_in_timestamp: number;
}

export type DiscountType = "PERCENT" | "AMOUNT";

export type ProductPageTabType =
  | "attributes"
  | "brief"
  | "articles"
  | "comments";

  export type CommentFilterType = "" | "comments" | "questions";
