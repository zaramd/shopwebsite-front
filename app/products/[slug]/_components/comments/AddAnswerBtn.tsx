"use client";

import ReplyIcon from "@/components/icons/ReplyIcon";
import { useFrontQueryUpdate } from "@/services/hooks/clientHooks";

interface PropsInterface {
  questionId: number;
}
const AddAnswerBtn = ({ questionId }: PropsInterface) => {
  const setFrontQuery = useFrontQueryUpdate();

  const openAddAnswerModal = () => {
    setFrontQuery({ question: questionId });
  };
  return (
    <button
      onClick={openAddAnswerModal}
      className="flex gap-1.25 items-center justify-center p-2.5 rounded-normal cursor-pointer text-white bg-main-primary transition-all hover:bg-main-secondary hover:shadow-[inset_1px_1px_2px_0px_#233334A8,inset_-1px_-1px_2px_0px_#CCFBFF]"
    >
      <ReplyIcon />
      <span className="font-normal text-md leading-[102%]">Send reply</span>
    </button>
  );
};

export default AddAnswerBtn;
