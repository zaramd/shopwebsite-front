import { getProductquestionsApi } from "@/services/api/product/ProductApi";
import { SearchParamsType } from "@/services/types";
import QuestionCard from "./QuestionCard";
import AddAnswerModal from "./AddAnswerModal";

interface PropsInterface {
  productId: number;
  queries: SearchParamsType;
}
const Questions = async ({ productId, queries }: PropsInterface) => {
  const questionPage = queries.questionPage ?? 1;
  const questionsData = await getProductquestionsApi(
    productId,
    Number(questionPage),
  );
  const questions = questionsData.data;
  return (
    <>
      {questions.length ? (
        questions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
          />
        ))
      ) : (
        <div>no questions found!</div>
      )}
      <AddAnswerModal questions={questions} />

      {/* TODO: add pagination */}
    </>
  );
};

export default Questions;
