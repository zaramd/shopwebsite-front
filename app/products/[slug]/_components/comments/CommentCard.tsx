import FilledStarIcon from "@/components/icons/FilledStarIcon";
import OutlineStarIcon from "@/components/icons/OutlineStarIcon";
import Image from "next/image";
import RecommendText from "./RecommendText";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import OutlineMinusSquare from "@/components/icons/OutlineMinusSquare";
import OutlineEyeIcon from "@/components/icons/OutlineEyeIcon";
import UsefullBtn from "./UsefullBtn";

const CommentCard = () => {
  const rateScore = Math.floor(Math.random() * 5) + 1;
  const pros = ["text"];
  return (
    <div className="relative grid gap-5 py-5 rounded-md bg-white">
      <div className="grid gap-5 px-5 ">
        {/* User Information Section */}
        <div className="flex items-center gap-2.5">
          <div className="relative w-11.25 h-11.25 border-2 border-main-trinity rounded-full overflow-hidden">
            <Image
              width={43}
              height={43}
              alt=""
              src={"/images/defaultUser.png"}
              className="w-10 h-auto object-contain"
            />
          </div>
          <div className="grid">
            <span className="font-semibold text-sm leading-[121%] text-text-black">
              Dr. James Sullivan
            </span>
            <span className="font-medium text-sm leading-[175%] text-main-trinity">
              Comment
            </span>
          </div>
        </div>
        {/* Rate and Date Section  */}
        <div className="absolute right-0 top-0 rounded-bl-md bg-body shadow-[1px_-1px_2px_0px_#1811322E_inset] pt-3.75 pb-2.5 pl-2.5 pr-5">
          <div className="flex gap-1 items-center justify-center">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="inline-flex [&>svg]:size-4.5">
                {i < rateScore ? <FilledStarIcon /> : <OutlineStarIcon />}
              </div>
            ))}
            <span className="font-medium text-sm leading-[157%] text-text-gray">
              ({rateScore})
            </span>
          </div>
          <span className="font-normal text-sm leading-[175%] text-text-black">
            Mar 20,2021
          </span>
        </div>
        <RecommendText recomend={"recomended"} />
        {/* Pros & cons Section */}
        <div className="grid gap-5 grid-cols-2 items-start">
          <div className="flex flex-col content-start gap-2.5 p-2.5 rounded-lg">
            <div className="flex gap-2.5 items-center text-green">
              <AddSquareIcon />
              <span className="font-normal text-sm leading-4.5">
                Positive points
              </span>
            </div>
            {pros.map((pro, i) => (
              <div key={i} className="p-2.5 rounded-md bg-body">
                <span className="font-normal text-sm leading-4.5 text-black">
                  {pro}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col content-start gap-2.5 p-2.5 rounded-lg">
            <div className="flex gap-2.5 items-center text-red">
              <OutlineMinusSquare />
              <span className="font-normal text-sm leading-4.5">
                Negative points
              </span>
            </div>

            {pros.map((con, i) => (
              <div key={i} className="p-2.5 rounded-md bg-body">
                <span className="font-normal text-sm leading-4.5 text-black">
                  {con}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Title Section  */}
        <h3 className="font-semibold text-sm leading-[175%] text-text-black">
          Now I understand why people actually spend money on their peripherals.
        </h3>
        {/* Document Section  */}
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="w-18.25 h-18.25 rounded-md overflow-hidden border-2 border-gray-300 "
            >
              <Image
                src={`/images/image2.png`}
                width={73}
                height={73}
                alt="t"
                className="w-full h-auto object-cover rounded-md"
              />
            </div>
          ))}
        </div>
        {/* Description Section  */}
        <details name="comment" className="group rounded-lg p-2.5">
          <summary
            className="relative flex list-none items-start gap-2.5 py-2 px-4 transition-all
        [&::-webkit-details-marker]:hidden font-normal text-sm leading-[175%] text-text-black"
          >
            <div className="max-h-33.75 transition-all group-open:max-h-120 group-open:pb-8.75 overflow-hidden">
              <p className="font-normal text-sm leading-[175%] text-text-gray">
                Yes, the quality of this product's super AMOLED display is
                amazingly stunning. Views and opinions Views and opinions Views
                and opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Yes, the quality
                of this product's super AMOLED display is amazingly stunning.
                Views and opinions Views and opinions Views and opinions Views
                and opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Yes, the quality of this product's
                super AMOLED display is amazingly stunning. Views and opinions
                Views and opinions Views and opinions Views and opinions Views
                and opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Yes, the quality of this product's super AMOLED display
                is amazingly stunning. Views and opinions Views and opinions
                Views and opinions Views and opinions Views and opinions Views
                and opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions Views and
                opinions Views and opinions Views and opinions
              </p>
            </div>
            <div
              className="absolute bottom-0 cursor-pointer w-full flex gap-2.5 items-center justify-center p-2.5 text-text-black bg-text-white
           opacity-95"
            >
              <OutlineEyeIcon />
              <span className="font-normal text-sm leading-[175%]">
                Full view
              </span>
            </div>
          </summary>
        </details>
      </div>
      <div className="flex gap-5 items-center pr-5">
        <div className="bg-body rounded-r-sm py-1.25 pr-2.5 pl-5">
          <span className="font-semibold text-sm leading-[175%] text-main-trinity">
            Verified Buyer
          </span>
        </div>
        <div className="bg-body rounded-sm py-1.25 px-2.5">
          <span className="font-semibold text-sm leading-[175%] text-main-trinity">
            Color: Gray
          </span>
        </div>
        <span className="font-normal text-sm leading-[175%] text-green">
          150 people found this comment helpful.
        </span>
        <UsefullBtn />
      </div>
    </div>
  );
};

export default CommentCard;
