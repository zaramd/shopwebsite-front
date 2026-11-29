import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { useField } from "formik";
import { useState } from "react";

const Pros = () => {
  const [field, , helper] = useField<string[]>("strengths");
  const pros = field.value ?? [];

  const handleAddPro = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    const value = e.currentTarget.value.trim();
    if (!value) return;
    helper.setValue([...pros, value]);
    e.currentTarget.value = "";
  };

  return (
    <div className="flex flex-col content-start gap-2.5 p-2.5 rounded-lg bg-body">
      <div className="flex gap-2.5 items-center text-green">
        <AddSquareIcon />
        <span className="font-normal text-sm leading-4.5">Positive points</span>
      </div>
      <input
        onKeyDown={(e) => handleAddPro(e)}
        className="w-full bg-text-white rounded-md border border-strok p-2.5 placeholder:text-text-black placeholder:opacity-60
        font-normal text-sm leading-[100%] text-text-black"
      />
      {pros.map((pro, i) => (
        <div key={i} className="p-2.5 rounded-md bg-white">
          <span className="font-normal text-sm leading-4.5 text-black">
            {pro}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Pros;
