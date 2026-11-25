import { getProductCommentsApi } from "@/services/api/product/ProductApi";
import { SearchParamsType } from "@/services/types";
import CommentCard from "./CommentCard";

interface PropsInterface {
  productId: number;
  queries: SearchParamsType;
}
const Comments = async ({ productId, queries }: PropsInterface) => {
  const commentPage = queries.commentPage ?? 1;
  const commentsData = await getProductCommentsApi(
    productId,
    Number(commentPage),
  );
  const comments = commentsData.data;
  return (
    <>
      {comments.length ? (
        comments.map((comment) => (
          <CommentCard key={comment.id} comment={comment} />
        ))
      ) : (
        <div>no comments found!</div>
      )}
      {/* TODO: add pagination */}
    </>
  );
};

export default Comments;
