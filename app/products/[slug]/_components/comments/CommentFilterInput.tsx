import Dropdown from "@/components/ui/Dropdown";
import { withQuery } from "@/services/hooks/serverHooks";
import { SearchParamsType } from "@/services/types";
import { CommentFilterType } from "@/services/types/ProductInterface";
import Link from "next/link";

const commentFilterItems: { title: string; value: CommentFilterType }[] = [
  {
    title: "All",
    value: "",
  },
  {
    title: "Comments",
    value: "comments",
  },
  {
    title: "Questions",
    value: "questions",
  },
];
interface PropsInterface {
  commentFilter: CommentFilterType;
  queries: SearchParamsType;
}
const CommentFilterInput = ({ commentFilter, queries }: PropsInterface) => {
  const selectedFilter =
    commentFilterItems.find((item) => item.value === commentFilter)?.title ??
    commentFilterItems[0].title;
  return (
    <Dropdown summary={selectedFilter} className="w-50">
      {commentFilterItems.map((item, i) => (
        <li
          key={i}
          className={`py-2.5 text-text-white font-normal text-md leading-[78%] ${i == 0 && "pt-0"}`}
        >
          <Link
            href={withQuery(queries, {
              filter: item.value,
            })}
            scroll={false}
          >
            {item.title}
          </Link>
        </li>
      ))}
    </Dropdown>
  );
};

export default CommentFilterInput;
