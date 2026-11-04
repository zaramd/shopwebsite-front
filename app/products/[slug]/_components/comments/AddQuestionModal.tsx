"use client";
import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";
import { Field, Form, Formik } from "formik";
import OutlineCopyIcon from "@/components/icons/OutlineCopyIcon";
import SubmitBtn from "@/components/btn/SubmitBtn";
import TextareaInput from "@/components/inputs/TextareaInput";
import { AddQuestionValidation } from "../../schema/ValidationSchema";

interface PropsInterface {
  AddQuestionModalIsOpen: boolean;
  onClose: () => void;
  onSubmited: () => void;
}
const AddQuestionModal = ({
  AddQuestionModalIsOpen,
  onClose,
  onSubmited,
}: PropsInterface) => {
  const submitQuestion = (data: { description: string }) => {
    onSubmited();
  };
  return (
    <BoxModalLayout isOpen={AddQuestionModalIsOpen} onClose={onClose}>
      <Formik
        initialValues={{
          description: "",
        }}
        validationSchema={AddQuestionValidation}
        onSubmit={(values) => submitQuestion(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col gap-5 md:w-121.25 h-full">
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
              <TextareaInput
                name="description"
                placeHolder="Question"
                error={
                  errors.description && touched.description
                    ? errors.description
                    : undefined
                }
              />
            </div>
            <div className="flex-1 flex items-end">
              <SubmitBtn label="send Question" bg="secondary" />
            </div>
          </Form>
        )}
      </Formik>
    </BoxModalLayout>
  );
};

export default AddQuestionModal;
