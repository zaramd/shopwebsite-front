import OutlineFilterIcon from "@/components/icons/OutlineFilterIcon";
import {
  BreadCrumbType,
  CommentFilterType,
} from "@/services/types/ProductInterface";
import { SearchParamsType } from "@/services/types";
import CommentFilterInput from "./CommentFilterInput";
import CommentAddBtns from "./CommentAddBtns";
import Comments from "./Comments";
import Questions from "./Questions";
import { Suspense } from "react";

interface PropsInterface {
  commentFilter: CommentFilterType;
  queries: SearchParamsType;
  productId: number;
  productBreadCrumb: BreadCrumbType[];
}
const CommentsSection = ({
  commentFilter,
  queries,
  productId,
  productBreadCrumb,
}: PropsInterface) => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-5 items-center justify-between py-3.75 px-5 rounded-md bg-body">
        <div className="flex items-center gap-2.5">
          <span className="text-text-black">
            <OutlineFilterIcon />
          </span>
          <span className="font-normal text-md leading-[98%] text-text-black">
            Filters Show comments:
          </span>
          <CommentFilterInput queries={queries} commentFilter={commentFilter} />
        </div>
        <CommentAddBtns productId={productId} productBreadCrumb={productBreadCrumb} />
      </div>
      <div className="relative w-full bg-body rounded-md p-5 pt-15 overflow-hidden">
        <div className="absolute z-1 top-[-1%] left-[-2%] rounded-[40px] pb-1.25 pt-5 pr-5 pl-10 bg-main-secondary">
          <span className="font-medium text-lg leading-[100%] text-body">
            Views and opinions
          </span>
        </div>
        <div className="grid gap-5 max-h-200 overflow-y-scroll hide-scrollbar">
          {commentFilter == "comments" && productId && (
            <Suspense fallback={<div>loading...</div>}>
              <Comments productId={productId} queries={queries} />
            </Suspense>
          )}
          {commentFilter == "questions" && productId && (
            <Suspense fallback={<div>loading...</div>}>
              <Questions productId={productId} queries={queries} />
            </Suspense>
          )}
        </div>
      </div>
    </>
  );
};

export default CommentsSection;
