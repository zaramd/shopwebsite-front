"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import OutlineMessageQuestionIcon from "@/components/icons/OutlineMessageQuestionIcon";
import OutlineMessageThreeIcon from "@/components/icons/OutlineMessageThreeIcon";
import { useState } from "react";
import CommentsApproveModal from "./CommentsApproveModal";
import AddQuestionModal from "./AddQuestionModal";
import AddCommentModal from "./AddCommentModal";
import { BreadCrumbType } from "@/services/types/ProductInterface";

interface PropsInterface {
  productId: number;
  productBreadCrumb: BreadCrumbType[];
}
const CommentAddBtns = ({ productId, productBreadCrumb }: PropsInterface) => {
  const [addQuestionModalIsOpen, setAddQuestionModalIsOpen] = useState(false);
  const [addCommentModalIsOpen, setAddCommentModalIsOpen] = useState(false);
  const [approveModalIsOpen, setApproveModalIsOpen] = useState(false);

  return (
    <div className="w-full md:w-fit flex flex-col md:flex-row gap-2.5 justify-self-end">
      <ActionBtn
        label="Add a Question"
        icon={<OutlineMessageQuestionIcon />}
        bg="secondary"
        pulse={true}
        onAction={() => setAddQuestionModalIsOpen(true)}
      />
      <ActionBtn
        label="Add a Comment"
        icon={<OutlineMessageThreeIcon />}
        bg="secondary"
        pulse={true}
        onAction={() => setAddCommentModalIsOpen(true)}
      />
      {/* Modals  */}
      <AddQuestionModal
        productId={productId}
        AddQuestionModalIsOpen={addQuestionModalIsOpen}
        onClose={() => setAddQuestionModalIsOpen(false)}
        onSubmited={() => {
          setAddQuestionModalIsOpen(false);
          setApproveModalIsOpen(true);
        }}
      />
      <AddCommentModal
        productId={productId}
        productBreadCrumb={productBreadCrumb}
        modalIsOpen={addCommentModalIsOpen}
        onClose={() => setAddCommentModalIsOpen(false)}
        onSubmited={() => {
          setAddCommentModalIsOpen(false);
          setApproveModalIsOpen(true);
        }}
      />
      <CommentsApproveModal
        modalIsOpen={approveModalIsOpen}
        onClose={() => setApproveModalIsOpen(false)}
      />
    </div>
  );
};

export default CommentAddBtns;
