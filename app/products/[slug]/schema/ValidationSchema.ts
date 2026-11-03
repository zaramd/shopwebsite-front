import * as Yup from "yup";

export const AddQuestionValidation = Yup.object({
  description: Yup.string().required("description is required"),
});
