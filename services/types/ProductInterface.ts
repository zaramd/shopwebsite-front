import { BackBoolean, MediaInterface } from ".";
import { UserSummaryInterface } from "./UserInterface";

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

export type CommentFilterType = "comments" | "questions";

export type breadCrumbTyp = {
  name: string;
  type: string;
  link: string;
  level: number;
};
interface ColorInterface {
  id: number;
  name_en: string;
  media: { icon: MediaInterface };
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
export interface FeatureInterface {
  id: number;
  name: string;
  media: {
    icon: MediaInterface;
  };
}
export interface ProductInterface {
  id: number;
  slug: string;
  name_en: string;
  review: string;
  bread_crumb: breadCrumbTyp[];
  club_is_active: BackBoolean;
  point_amount: number;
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
  features: [];
}

export interface GetProductApiInterface {
  data: ProductInterface;
}

export interface GetProductSidebarApiInterface {
  data: ProductSidebarInterface[];
}

export interface ProductSidebarInterface {
  id: number;
  title: string;
  link: string;
  is_blog: BackBoolean;
  is_video: BackBoolean;
  poster_file: string;
  summary: string;
}

export interface GetProductsSliderApiInterface {
  data: ProductSummaryInterface[];
}

type CommentOfferType = "NOT_SUGGESTED";
export interface CommentInterface {
  id: number;
  title: string;
  body: string;
  rate: number;
  like: number;
  dislike: number;
  weaknesses: string[] | [];
  strengths: string[] | [];
  offer: CommentOfferType;
  is_buyer: BackBoolean;
  liked_by_user: BackBoolean;
  created_at: string;
  related: {
    id: number;
    name: string;
    bread_crumb: string;
    image: string;
  };
  media: {
    attachment: MediaInterface[];
  };
  user: UserSummaryInterface;
  item: ProductItemInterface;
}
export interface GetProductCommentsApiInterface {
  data: CommentInterface[];
  meta: {
    current_page: number;
    from: number;
    to: number;
    total: number;
    last_page: number;
  };
}
export interface QuestionInterface {
  id: number;
  body: string;
  created_at: string;
  user: UserSummaryInterface;
  answers: AnswerInterface[];
}
export interface AnswerInterface {
  id: number;
  body: string;
  created_at: string;
}
export interface GetProductQuestionsApiInterface {
  data: QuestionInterface[];
  meta: {
    current_page: number;
    from: number;
    to: number;
    total: number;
    last_page: number;
  };
}
