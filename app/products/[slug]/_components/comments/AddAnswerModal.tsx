"use client";
import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";
import { Form, Formik } from "formik";
import OutlineCopyIcon from "@/components/icons/OutlineCopyIcon";
import SubmitBtn from "@/components/btn/SubmitBtn";
import TextareaInput from "@/components/inputs/TextareaInput";
import { AddAnswerValidation } from "../../schema/ValidationSchema";
import { useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { QuestionInterface } from "@/services/types/ProductInterface";
import { useFrontQueryUpdate } from "@/services/hooks/clientHooks";
import { StoreReplyApi } from "@/services/api/question/QuestionApi";
import { toast } from "sonner";
import { showApiErrors } from "@/services/api/showApiErrors";

interface PropsInterface {
  questions: QuestionInterface[];
}
const AddAnswerModal = ({ questions }: PropsInterface) => {
  const [isPending, startTransaction] = useTransition();
  const params = useSearchParams();
  const questionId = params.get("question");
  const question = questions.find((q) => q.id == Number(questionId));
  const [AddAnswerModalIsOpen, setAddAnswerModalIsOpen] = useState(false);
  const setFrontQuery = useFrontQueryUpdate();

  useEffect(() => {
    if (!!questionId) {
      setAddAnswerModalIsOpen(true);
    }
  }, [questionId]);

  const submitAnswer = (data: { body: string }) => {
    if (!questionId) return;
    startTransaction(async () => {
      const response = await StoreReplyApi(Number(questionId), data);
      if (response.success) {
        toast.success("your answer stored successfully");
        closeModal();
        return;
      }
      showApiErrors(response);
    });
  };

  const closeModal = () => {
    setAddAnswerModalIsOpen(false);
    setFrontQuery({ question: null });
  };
  return (
    <BoxModalLayout isOpen={AddAnswerModalIsOpen} onClose={closeModal}>
      <div className="flex flex-col gap-5 lg:w-121.25 h-full">
        <div className="grid gap-5 p-5 rounded-md bg-body">
          <h3 className="font-normal text-sm leading-4.5 text-text-black">
            Question Text:
          </h3>
          <p className="font-light text-xs leading-4.5 text-text-black">
            {question?.body}
          </p>
        </div>
        <Formik
          initialValues={{
            body: "",
          }}
          validationSchema={AddAnswerValidation}
          onSubmit={(values) => submitAnswer(values)}
        >
          {() => (
            <Form className="flex flex-col gap-5">
              <div className="grid gap-2.5 p-5 rounded-md bg-body">
                <div className="flex items-center justify-between">
                  <span className="font-normal text-sm leading-4.5 text-text-black">
                    Answer text:
                  </span>
                  <button type="button" className="flex items-center gap-2.5">
                    <OutlineCopyIcon />
                    <span className="font-normal text-sm leading-4.5 text-text-black">
                      Copy text to clipboard
                    </span>
                  </button>
                </div>
                <TextareaInput name="body" placeHolder="answer" />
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
      </div>
    </BoxModalLayout>
  );
};

export default AddAnswerModal;
