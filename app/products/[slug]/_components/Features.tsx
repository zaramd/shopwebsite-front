import OutlineShieldTickIcon from "@/components/icons/OutlineShieldTickIcon";

const Features = () => {
  return (
    <div className="flex items-center justify-start md:justify-center gap-8 py-4.5 bg-body overflow-y-scroll hide-scrollbar motion-safe:scroll-smooth">
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="flex items-center justify-center gap-1 text-text-black"
        >
          <OutlineShieldTickIcon />
          <span className="font-normal text-sm leading-[146%] text-nowrap">
            Online order tracking
          </span>
        </div>
      ))}
    </div>
  );
};

export default Features;
