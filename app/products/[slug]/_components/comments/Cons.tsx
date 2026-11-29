import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import { useField } from "formik";
import { useState } from "react";

const Cons = () => {
  const [field, , helper] = useField<string[]>("weaknesses");
  const cons = field.value ?? [];

  const handleAddCons = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    const value = e.currentTarget.value.trim();
    if (!value) return;
    helper.setValue([...cons, value]);
    e.currentTarget.value = "";
  };
  return (
    <div className="flex flex-col content-start gap-2.5 p-2.5 rounded-lg bg-body">
      <div className="flex gap-2.5 items-center text-red">
        <OutlineMinusSquare />
        <span className="font-normal text-sm leading-4.5">Negative points</span>
      </div>
      <input
        onKeyDown={(e) => handleAddCons(e)}
        className="w-full bg-text-white rounded-md border border-strok p-2.5 placeholder:text-text-black placeholder:opacity-60
        font-normal text-sm leading-[100%] text-text-black"
      />
      {cons.map((con, i) => (
        <div key={i} className="p-2.5 rounded-md bg-white">
          <span className="font-normal text-sm leading-4.5 text-black">
            {con}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Cons;
