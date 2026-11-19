import ExpandArrowIcon from "@/components/icons/ExpandArrowIcon";
import MessageQuestionIcon from "@/components/icons/MessageQuestionIcon";
import AnswerCard from "./AnswerCard";
import ReplyIcon from "@/components/icons/ReplyIcon";
import NavigateBtn from "@/components/btn/NavigateBtn";
import { withQuery } from "@/services/hooks/serverHooks";
import { SearchParamsType } from "@/services/types";
import { QuestionInterface } from "@/services/types/ProductInterface";
interface PropsInterface {
  queries: SearchParamsType;
  question: QuestionInterface;
}
const QuestionCard = ({ queries, question }: PropsInterface) => {
  return (
    <div className="grid gap-5 p-5 rounded-md bg-white">
      <div className="flex items-center gap-2.5">
        <span className="text-main-trinity">
          <MessageQuestionIcon />
        </span>
        <div className="grid">
          <span className="font-semibold text-sm leading-[121%] text-text-black">
            {question.user.full_name}
          </span>
          <span className="font-medium text-sm leading-[175%] text-main-trinity">
            Question
          </span>
        </div>
      </div>
      <p className="font-semibold text-sm leading-[175%] text-text-black">
        {question.body}
      </p>
      {!!question.answers.length && <AnswerCard answer={question.answers[0]} />}
      {question.answers.length > 1 && (
        <details className="group/more">
          <summary
            className="flex list-none cursor-pointer items-center gap-2.5 px-2.5 py-2 text-sm leading-[175%]
           text-main-trinity [&::-webkit-details-marker]:hidden"
          >
            <span className="transition-transform duration-300 group-open/more:rotate-180">
              <ExpandArrowIcon />
            </span>
            <span className="group-open/more:hidden">
              See {question.answers.length - 1} more answers to this question
            </span>

            <span className="hidden group-open/more:inline">Hide answers</span>
          </summary>

          <div className="grid gap-2.5 pt-2.5">
            {question.answers
              .slice(1, question.answers.length)
              .map((answer) => (
                <AnswerCard key={answer.id} answer={answer} />
              ))}
          </div>
        </details>
      )}
      {/* TODO:sumbmit answer btn  */}
      <div className="flex justify-end">
        <NavigateBtn
          href={withQuery(queries, {
            question: question.id,
          })}
          label="Send reply"
          icon={<ReplyIcon />}
          scroll={false}
        />
      </div>
    </div>
  );
};

export default QuestionCard;
