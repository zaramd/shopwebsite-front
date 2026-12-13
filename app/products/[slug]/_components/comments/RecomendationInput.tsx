import RecommendText from "./RecommendText";
import { useField } from "formik";

const RecomendationInput = () => {
  const [field, , helpers] = useField("offer");
  const recommend = field.value;

  const changeMode = () => {
    switch (recommend) {
      case "SUGGESTED":
        helpers.setValue("NOT_SURE");
        break;
      case "NOT_SURE":
        helpers.setValue("NOT_SUGGESTED");
        break;
      default:
        helpers.setValue("SUGGESTED");
    }
  };
  return (
    <div className="w-fit flex items-center justify-between gap-3 p-2.5 rounded-md bg-body">
      <button
        type="button"
        onClick={changeMode}
        className={`relative w-15 h-3.75 rounded-[18px] shadow-[0px_0px_5px_0px_#00000080_inset] transition-colors
             ${recommend == "SUGGESTED" && "bg-main-secondary"} ${recommend == "NOT_SURE" && "bg-[#FB9600]"} 
             ${recommend == "NOT_SUGGESTED" && "bg-[#FF0303]"}`}
      >
        <div
          className={`absolute w-3.75 h-3.75 top-0 bg-[#E4E4FF] rounded-full shadow-[1px_0px_2px_0px_#00000057] left-0 translate-0
             transition-all ${recommend == "NOT_SURE" && "-translate-x-1/2 left-1/2"} 
             ${recommend == "NOT_SUGGESTED" && "left-[calc(100%-15px)]"}`}
        />
      </button>
      <RecommendText recommend={recommend} />
    </div>
  );
};

export default RecomendationInput;
