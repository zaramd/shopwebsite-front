import { Field } from "formik";

interface PropsInterface {
  name: string;
  placeHolder: string;
  error?: string;
}
const TextareaInput = ({ name, placeHolder, error }: PropsInterface) => {
  return (
    <div className="w-full">
      <Field
        name={name}
        className="w-full bg-white rounded-lg p-2.5 border border-stroke"
        as="textarea"
        col={10}
        rows={10}
        placeholder={placeHolder}
      />
      <div className="min-h-6 text-left">
        <span className="text-red text-sm">{!!error && error}</span>
      </div>
    </div>
  );
};

export default TextareaInput;
