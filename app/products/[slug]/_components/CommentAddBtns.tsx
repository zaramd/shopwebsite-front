"use client";
import ActionBtn from "@/components/btn/ActionBtn";
import OutlineMessageQuestionIcon from "@/components/icons/OutlineMessageQuestionIcon";
import OutlineMessageThreeIcon from "@/components/icons/OutlineMessageThreeIcon";
import { useState } from "react";
import AddQuestionModal from "./AddQuestionModal";
import CommentsApproveModal from "./CommentsApproveModal";

const CommentAddBtns = () => {
  const [addQuestionModalIsOpen, setAddQuestionModalIsOpen] = useState(false);
  const [addCommentModalIsOpen, setAddCommentModalIsOpen] = useState(false);
  const [approveModalIsOpen, setApproveModalIsOpen] = useState(false);

  return (
    <div className="flex gap-2.5">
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
      />
      {/* Modals  */}
      <AddQuestionModal
        AddQuestionModalIsOpen={addQuestionModalIsOpen}
        onClose={() => setAddQuestionModalIsOpen(false)}
        onSubmited={() => {
          setAddQuestionModalIsOpen(false);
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
