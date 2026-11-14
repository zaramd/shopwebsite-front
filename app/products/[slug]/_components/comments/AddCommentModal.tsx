"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import SubmitBtn from "@/components/btn/SubmitBtn";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import OutlineMessageThreeIcon from "@/components/icons/OutlineMessageThreeIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";
import { Form, Formik } from "formik";
import { AddCommentValidation } from "../../schema/ValidationSchema";
import { useState } from "react";
import OutlineStarIcon from "@/components/icons/OutlineStarIcon";
import FilledStarIcon from "@/components/icons/FilledStarIcon";
import RecomendationInput from "./RecomendationInput";
import { Input } from "@/components/inputs/Input";
import CommentUploadInput from "./CommentUploadInput";
import Pros from "./Pros";
import Cons from "./Cons";
import OutlineCopyIcon from "@/components/icons/OutlineCopyIcon";
import TextareaInput from "@/components/inputs/TextareaInput";

interface PropsInterface {
  modalIsOpen: boolean;
  onClose: () => void;
  onSubmited: () => void;
}

const AddCommentModal = ({
  modalIsOpen,
  onClose,
  onSubmited,
}: PropsInterface) => {
  const [rateScore, setRateScore] = useState(0);

  const submitComment = (values: { star: number }) => {};

  return (
    <BoxModalLayout isOpen={modalIsOpen} onClose={onClose}>
      <Formik
        initialValues={{
          star: 0,
          description: "",
        }}
        validationSchema={AddCommentValidation}
        onSubmit={(values) => submitComment(values)}
      >
        {({ errors, touched }) => {
          return (
            <Form className="w-full lg:w-232.25 grid gap-7.5">
              {/* Header Section  */}
              <div className="flex items-center gap-2.5 rounded-md p-3.75 bg-main-trinity text-text-white">
                <OutlineMessageThreeIcon />
                <h3 className="font-medium text-md leading-4.5">comment</h3>
              </div>
              {/* Content Section  */}
              <div className="h-[58vh] overflow-y-scroll hide-scrollbar flex flex-col content-start gap-7.5">
                <div className="flex items-center justify-between">
                  {/* Status Section  */}
                  <div className="rounded-sm p-2 bg-body rounded-tl-2xl">
                    <span className="font-normal text-sm leading-5.25 text-black">
                      Awaiting approval
                    </span>
                  </div>
                  {/* Rate Section */}
                  <div className="flex gap-2.5 items-center justify-center rounded-sm p-2 bg-main-trinity rounded-tr-2xl">
                    {Array.from({ length: 5 }, (_, i) => (
                      <button
                        type="button"
                        onClick={() => setRateScore(i)}
                        key={i}
                      >
                        {i <= rateScore ? (
                          <FilledStarIcon />
                        ) : (
                          <OutlineStarIcon />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Breadcrump Section  */}
                <div className="flex">
                  {Array.from({ length: 3 }, (_, i) => (
                    <div key={i}>
                      <span className="font-normal text-sm leading-5.25 text-text-black">
                        mobile
                      </span>
                      {i !== 2 && (
                        <span className="font-normal text-sm leading-5.25 text-text-black">
                          \
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                {/* Recomendation Section  */}
                <RecomendationInput />
                {/* Title Section  */}
                <div className="grid gap-2.5 py-4 px-5 rounded-md bg-body">
                  <span className="font-normal text-sm leading-4.5 text-text-black">
                    Comment Title:
                  </span>
                  <Input
                    name="title"
                    placeholder="Example: I was satisfied with my purchase."
                  />
                </div>
                {/* Upload File Section  */}
                <div className="grid gap-1.5">
                  <CommentUploadInput />
                  <span className="font-normal text-xs leading-[100%] text-text-black opacity-40">
                    Maximum 5 photos and 2 videos of 100 MB each
                  </span>
                </div>
                {/* Pros & cons Section */}
                <div className="grid gap-5 grid-cols-2 items-start">
                  <Pros />
                  <Cons />
                </div>
                {/* Description Section  */}
                <div className="grid gap-2.5 p-5 rounded-md bg-body">
                  <div className="flex items-center justify-between">
                    <span className="font-normal text-sm leading-4.5 text-text-black">
                      Comment text:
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
                    placeHolder="description"
                    error={
                      errors.description && touched.description
                        ? errors.description
                        : undefined
                    }
                  />
                </div>
              </div>
              {/* Submit Section  */}
              <div className="bg-body py-2.5 rounded-md">
                <div className="flex gap-2.5 p-2.5 items-center rounded-sm bg-text-white">
                  <span className="flex-1 font-normal text-sm leading-5.25 text-black">
                    send Comment:
                  </span>
                  <div>
                    <ActionBtn
                      bg="body"
                      label="cancel"
                      icon={<OutlineMinusSquare />}
                      onAction={onClose}
                    />
                  </div>
                  <div>
                    <SubmitBtn
                      bg="primary"
                      label="submit"
                      icon={<AddSquareIcon />}
                    />
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </BoxModalLayout>
  );
};

export default AddCommentModal;
