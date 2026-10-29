import ActionBtn from "@/components/btn/ActionBtn";
import OutlineFilterIcon from "@/components/icons/OutlineFilterIcon";
import OutlineMessageQuestionIcon from "@/components/icons/OutlineMessageQuestionIcon";
import OutlineMessageThreeIcon from "@/components/icons/OutlineMessageThreeIcon";
import CommentFilterInput from "./CommentFilterInput";
import { CommentFilterType } from "@/services/types/ProductInterface";
import { SearchParamsType } from "@/services/types";

interface PropsInterface {
  commentFilter: CommentFilterType;
  queries: SearchParamsType;
}
const Comments = ({ commentFilter, queries }: PropsInterface) => {
  return (
    <>
      <div className="flex gap-2.5 items-center justify-between py-3.75 px-5 rounded-md bg-body">
        <div className="flex items-center gap-2.5">
          <span className="text-text-black">
            <OutlineFilterIcon />
          </span>
          <span className="font-normal text-md leading-[98%] text-text-black">
            Filters Show comments:
          </span>
          <CommentFilterInput queries={queries} commentFilter={commentFilter} />
        </div>
        <div className="flex gap-2.5">
          <ActionBtn
            label="Add a Question"
            icon={<OutlineMessageQuestionIcon />}
            bg="secondary"
            pulse={true}
          />
          <ActionBtn
            label="Add a Comment"
            icon={<OutlineMessageThreeIcon />}
            bg="secondary"
            pulse={true}
          />
        </div>
      </div>
    </>
  );
};

export default Comments;
