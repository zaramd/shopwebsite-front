import SearchStatusIcon from "../../icons/SearchStatusIcon";
import MenuRectangleRight from "@/components/icons/MenuRectangleRight";
import MenuRectangleLeft from "@/components/icons/MenuRectangleLeft";

const HeaderSearch = () => {
  return (
    <div className="container max-w-195">
      <div className="relative  flex items-start">
        {/* Left corner*/}
        <MenuRectangleLeft />
        {/* Search Part  */}
        <div className="flex-1 pb-2.5 bg-main-primary h-14.75 flex items-center justify-center rounded-b-[1px] shadow-[0_8px_10px_-6px_#00000080]">
          <div className="flex gap-1.5 bg-white rounded-sm p-2.5 148.25 w-full">
            <SearchStatusIcon />
            <input
              className="w-full font-normal text-sm leading-[41%] text-text-black"
              placeholder="search..."
            />
          </div>
        </div>
        {/* Right Corner  */}
        <MenuRectangleRight />
      </div>
    </div>
  );
};

export default HeaderSearch;
