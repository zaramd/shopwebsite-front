import * as Yup from "yup";

export const AddQuestionValidation = Yup.object({
  body: Yup.string().required("description is required."),
  product_id: Yup.number(),
});

export const AddAnswerValidation = Yup.object({
  body: Yup.string().required("description is required."),
});

export const AddCommentValidation = Yup.object({
  star: Yup.number().required(),
  description: Yup.string().required(),
});

export const LoginValidation = Yup.object({
  mobile_number: Yup.number().required("mobile number is required."),
});
export const LoginCodeValidation = Yup.object({
  code: Yup.number()
    .min(6, "The OTP code should be 6 characters.")
    .required("OTP code is required."),
});
