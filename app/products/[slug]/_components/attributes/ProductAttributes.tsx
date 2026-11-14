import AttributeCard from "./AttributeCard";
import SidebarCard from "./SidebarCard";

const ProductAttributes = () => {
  return (
    <div className="grid md:grid-cols-3 gap-5 h-170">
      <div className="h-full col-span-2 flex flex-col gap-2.5 bg-body p-5 rounded-md overflow-y-scroll hide-scrollbar">
        {Array.from({ length: 14 }, (_, i) => (
          <AttributeCard key={i} />
        ))}
      </div>
      <div className="h-full flex flex-col gap-5 overflow-y-scroll hide-scrollbar">
        {Array.from({ length: 14 }, (_, i) => (
          <SidebarCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default ProductAttributes;
