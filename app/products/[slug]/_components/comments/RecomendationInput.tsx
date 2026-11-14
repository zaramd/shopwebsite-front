import { recomendType } from "@/services/types";
import { useState } from "react";
import RecommendText from "./RecommendText";

const RecomendationInput = () => {
  const [recomend, setRecomend] = useState<recomendType>("recomended");
  const changeMode = () => {
    switch (recomend) {
      case "recomended":
        setRecomend("not_sure");
        break;
      case "not_sure":
        setRecomend("not");
        break;
      default:
        setRecomend("recomended");
    }
  };
  return (
    <div className="w-fit flex items-center justify-between gap-3 p-2.5 rounded-md bg-body">
      <button
        type="button"
        onClick={changeMode}
        className={`relative w-15 h-3.75 rounded-[18px] shadow-[0px_0px_5px_0px_#00000080_inset] transition-colors
             ${recomend == "recomended" && "bg-main-secondary"} ${recomend == "not_sure" && "bg-[#FB9600]"} 
             ${recomend == "not" && "bg-[#FF0303]"}`}
      >
        <div
          className={`absolute w-3.75 h-3.75 top-0 bg-[#E4E4FF] rounded-full shadow-[1px_0px_2px_0px_#00000057] left-0 translate-0
             transition-all ${recomend == "not_sure" && "-translate-x-1/2 left-1/2"} 
             ${recomend == "not" && "left-[calc(100%-15px)]"}`}
        />
      </button>
      <RecommendText recomend={recomend} />
    </div>
  );
};

export default RecomendationInput;
