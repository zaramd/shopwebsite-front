"use client";
import { Field, useField } from "formik";

interface PropsInterface {
  name: string;
  placeholder: string;
}
export const Input = ({ name, placeholder }: PropsInterface) => {
  const [, meta] = useField(name);
  const error = meta.error;

  return (
    <div className="w-full">
      <Field
        name={name}
        placeholder={placeholder}
        className={`w-full bg-text-white rounded-md border border-black p-2.5 placeholder:text-text-black placeholder:opacity-60
        font-normal text-sm leading-[100%] text-text-black ${!!error && meta.touched && "border-red!"}`}
      />
      <div className="min-h-6 text-left">
        <span className="text-red font-normal text-sm">
          {!!error && meta.touched && error}
        </span>
      </div>
    </div>
  );
};
