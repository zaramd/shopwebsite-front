import { Field, useField } from "formik";

interface PropsInterface {
  name: string;
  placeHolder: string;
}
const TextareaInput = ({ name, placeHolder }: PropsInterface) => {
  const [, meta] = useField(name);
  const error = meta.error;

  return (
    <div className="w-full">
      <Field
        name={name}
        className={`w-full bg-white rounded-lg p-2.5 border border-stroke outline-0 ${!!error && meta.touched && "border-red!"}`}
        as="textarea"
        col={10}
        rows={10}
        placeholder={placeHolder}
      />
      <div className="min-h-6 text-left">
        <span className="text-red text-sm">
          {!!error && meta.touched && error}
        </span>
      </div>
    </div>
  );
};

export default TextareaInput;
