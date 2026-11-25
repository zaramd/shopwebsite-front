import sanitizeHtml from "sanitize-html";

interface PropsInterface {
  review?: string;
}
const Introduction = ({ review="" }: PropsInterface) => {
  return (
    <div className="relative w-full bg-body rounded-md p-5 pt-15 overflow-hidden">
      <div className="absolute z-1 top-[-3%] left-[-2%] rounded-[40px] pb-1.25 pt-3.5 pr-5 pl-10 bg-main-secondary">
        <span className="font-medium text-lg leading-[100%] text-body">
          Expert Review
        </span>
      </div>
      <div
        className="w-full h-full bg-text-white rounded-md p-2.5"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(review) }}
      />
    </div>
  );
};

export default Introduction;
