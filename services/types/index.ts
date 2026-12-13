import { ReactNode } from "react";

export interface MobileMenueInterface {
  title: string;
  icon: ReactNode;
  activeIcon: ReactNode;
  isSpecial: boolean;
  hasNumber: boolean;
  exact: boolean;
  href: string;
}

export interface OriginalMediaInterface {
  id: number;
  disk: string;
  path: string;
  prefix: string;
  separator: string;
  name: string;
  extension: string;
  options: {
    size: number;
    mime_type: string;
  };
  destroy_at: string | null;
  created_at: string;
  updated_at: string;
  pivot: {
    type: MediaType;
  };
}

export interface MediaInterface {
  id: number;
  name: string;
  file: string;
  mime_type: string;
  extension: string;
}

export type BackBoolean = 0 | 1;

type MediaType = "MAIN" | "ICON";

export type SearchParamsType = Record<string, string | string[] | undefined>;

export type RecommendType = "SUGGESTED" | "NOT_SUGGESTED" | "NOT_SURE";

export type RateType = 0 | 1 | 2 | 3 | 4 | 5;
export interface StoreCommentInterface {
  product_id: number;
  rate: RateType;
  title: string;
  body: string;
  offer: RecommendType;
  weaknesses: string[] | [];
  strengths: string[] | [];
  media_ids: number[] | [];
}
