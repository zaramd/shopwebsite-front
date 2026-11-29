import FilledStarIcon from "@/components/icons/FilledStarIcon";
import OutlineStarIcon from "@/components/icons/OutlineStarIcon";
import { useField } from "formik";

const AddRateScore = () => {
  const [field, , helper] = useField("rate");
  const rateScore = field.value;

  const setRateScore = (rate: number) => {
    helper.setValue(rate);
  };
  return (
    <div className="flex gap-2.5 items-center justify-center rounded-sm p-2 bg-main-trinity rounded-tr-2xl">
      {Array.from({ length: 5 }, (_, i) => (
        <button type="button" onClick={() => setRateScore(i + 1)} key={i}>
          {i < rateScore ? <FilledStarIcon /> : <OutlineStarIcon />}
        </button>
      ))}
    </div>
  );
};

export default AddRateScore;
