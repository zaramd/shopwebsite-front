import { RecommendType } from "@/services/types";
import * as Yup from "yup";

export const AddQuestionValidation = Yup.object({
  body: Yup.string().required("description is required."),
  product_id: Yup.number(),
});

export const AddAnswerValidation = Yup.object({
  body: Yup.string().required("description is required."),
});

export const StoreCommentValidation = Yup.object({
  product_id: Yup.number().required(),
  rate: Yup.number().min(1).max(5).required("Rate is required"),
  title: Yup.string().required("Title is required."),
  body: Yup.string().required("Description is required."),
  offer: Yup.mixed<RecommendType>()
    .oneOf(["NOT_SUGGESTED", "NOT_SURE", "SUGGESTED"])
    .required(),
  weaknesses: Yup.array(),
  strengths: Yup.array().of(Yup.string()),
  media_ids: Yup.array().of(Yup.number()),
});

export const LoginValidation = Yup.object({
  mobile_number: Yup.number().required("mobile number is required."),
});
export const LoginCodeValidation = Yup.object({
  code: Yup.number()
    .min(6, "The OTP code should be 6 characters.")
    .required("OTP code is required."),
});

export const CartCheckoutValidation = Yup.object({
  description: Yup.string(),
});
