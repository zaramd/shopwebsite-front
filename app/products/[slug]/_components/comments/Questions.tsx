import { getProductquestionsApi } from "@/services/api/product/ProductApi";
import { SearchParamsType } from "@/services/types";
import QuestionCard from "./QuestionCard";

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
          <QuestionCard key={question.id} question={question} queries={queries} />
        ))
      ) : (
        <div>no questions found!</div>
      )}
      {/* TODO: add pagination */}
    </>
  );
};

export default Questions;
