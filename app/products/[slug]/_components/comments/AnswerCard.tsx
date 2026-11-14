import ExpandArrowIcon from "@/components/icons/ExpandArrowIcon";

const AnswerCard = () => {
  return (
    <details name="question" className="group rounded-lg p-2.5 bg-body">
      <summary
        className="flex list-none items-start gap-2.5 py-2 px-4 [&::-webkit-details-marker]:hidden 
        font-normal text-sm leading-[175%] text-text-black"
      >
        <div className="flex grow items-start max-h-6 transition-all group-open:max-h-120 overflow-hidden">
          <span>Answer: </span>
          <p className="grow">
            Yes, the quality of this product's super AMOLED display is amazingly
            stunning. Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Yes, the quality of this product's super AMOLED display is
            amazingly stunning. Views and opinions Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Yes, the quality of this product's super AMOLED
            display is amazingly stunning. Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Views and opinions Yes, the quality of this product's super
            AMOLED display is amazingly stunning. Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions Views and opinions Views and
            opinions Views and opinions Views and opinions Views and opinions
            Views and opinions Views and opinions
          </p>
        </div>
        <span className="cursor-pointer text-main-trinity shrink-0 transition-transform duration-300 group-open:rotate-180">
          <ExpandArrowIcon />
        </span>
      </summary>
    </details>
  );
};

export default AnswerCard;
