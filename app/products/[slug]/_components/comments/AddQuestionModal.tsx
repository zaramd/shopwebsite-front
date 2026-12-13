"use client";
import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";
import { Form, Formik } from "formik";
import OutlineCopyIcon from "@/components/icons/OutlineCopyIcon";
import SubmitBtn from "@/components/btn/SubmitBtn";
import TextareaInput from "@/components/inputs/TextareaInput";
import { AddQuestionValidation } from "../../schema/ValidationSchema";
import { useTransition } from "react";
import {
  StoreQuestionApi,
  StoreQuestionInterface,
} from "@/services/api/question/QuestionApi";
import { showApiErrors } from "@/services/api/showApiErrors";

interface PropsInterface {
  AddQuestionModalIsOpen: boolean;
  onClose: () => void;
  onSubmited: () => void;
  productId: number;
}
const AddQuestionModal = ({
  productId,
  AddQuestionModalIsOpen,
  onClose,
  onSubmited,
}: PropsInterface) => {
  const [isPending, startTransition] = useTransition();

  const submitQuestion = (data: StoreQuestionInterface) => {
    startTransition(async () => {
      const response = await StoreQuestionApi(data);
      if (response.success) {
        onSubmited();
        return;
      }
      showApiErrors(response);
    });
  };
  return (
    <BoxModalLayout isOpen={AddQuestionModalIsOpen} onClose={onClose}>
      <Formik
        initialValues={{
          body: "",
          product_id: productId,
        }}
        validationSchema={AddQuestionValidation}
        onSubmit={(values) => submitQuestion(values)}
      >
        {() => (
          <Form className="flex flex-col gap-5 lg:w-121.25 h-full">
            <div className="grid gap-2.5 p-5 rounded-md bg-body">
              <div className="flex items-center justify-between">
                <span className="font-normal text-sm leading-4.5 text-text-black">
                  Question text:
                </span>
                <button type="button" className="flex items-center gap-2.5">
                  <OutlineCopyIcon />
                  <span className="font-normal text-sm leading-4.5 text-text-black">
                    Copy text to clipboard
                  </span>
                </button>
              </div>
              <TextareaInput name="body" placeHolder="Question" />
            </div>
            <div className="flex-1 flex items-end">
              <SubmitBtn
                label="send Question"
                bg="secondary"
                isLoading={isPending}
              />
            </div>
          </Form>
        )}
      </Formik>
    </BoxModalLayout>
  );
};

export default AddQuestionModal;
