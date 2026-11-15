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

export type DiscountType = "NONE" | "PERCENT" | "AMOUNT";

export type ProductPageTabType =
  | "attributes"
  | "brief"
  | "articles"
  | "comments";

export type CommentFilterType = "" | "comments" | "questions";

export type breadCrumbTyp = {
  name: string;
  type: string;
  link: string;
  level: number;
};
interface ColorInterface {
  id: number;
  name_en: string;
  madeia: { icon: MediaInterface };
}
interface GuaranteeInterface {
  id: number;
  name: string;
}
export interface ProductItemInterface {
  id: number;
  is_main: BackBoolean;
  is_special: BackBoolean;
  stock: number;
  in_stock: number;
  max_cart_qty: number;
  has_discount: BackBoolean;
  discount_type: DiscountType;
  price: number;
  discount_amount: number;
  discounted: number;
  discount_in_percent: number;
  discount_in_amount: number;
  price_prettified: string;
  discounted_prettified: string;
  discount_in_amount_prettified: string;
  special_info: {
    name: string;
    to_expire_in_timestamp: number;
  };
  in_user_stock_notification: BackBoolean;
  color: ColorInterface;
  guarantee: GuaranteeInterface;
  media: {
    main: MediaInterface;
  };
}
export type AttributeTypeType =
  | "TEXT"
  | "BOOLEAN"
  | "SINGLE_OPTION"
  | "MULTIPLE_OPTION";

interface AttributeInterface {
  id: number;
  name: string;
  type: AttributeTypeType;
  media: { icon: MediaInterface };
}
export interface ProductAttributeInterface {
  id: number;
  value: string;
  summary_en: string;
  content: string;
  is_default: BackBoolean;
  is_main: BackBoolean;
  attribute: AttributeInterface;
  options: {
    id: number;
    name_en: string;
  }[];
}

export interface ProductInterface {
  id: number;
  slug: string;
  name_en: string;
  bread_crumb: breadCrumbTyp[];
  club_is_active: BackBoolean;
  poin_amount: number;
  visit_count: number;
  comment_count: number;
  question_count: number;
  rate_avg: number;
  suggested_count: number;
  wishlistable: BackBoolean;
  commentable: BackBoolean;
  in_stock_notificationable: BackBoolean;
  in_user_wishlist: BackBoolean;
  items: ProductItemInterface[];
  media: {
    gallery: MediaInterface[];
  };
  attributes: ProductAttributeInterface[];
}

export interface GetProductApiInterface {
  data: ProductInterface;
}
