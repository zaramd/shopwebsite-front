import * as Yup from "yup";

export const AddQuestionValidation = Yup.object({
  description: Yup.string().required("description is required"),
});

export const AddCommentValidation = Yup.object({
  star: Yup.number().required(),
  description: Yup.string().required(),
});
