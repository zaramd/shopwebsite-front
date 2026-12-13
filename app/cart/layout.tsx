import { ReactNode } from "react";

const ProductLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="container px-5 flex flex-col gap-5 rounded-lg pb-5 bg-white pt-25 md:pt-20">
      <h3 className="font-medium text-lg leading-[100%] text-text-black">
        Shopping cart
      </h3>
      {/* Seporator Section */}
      <div className="w-full flex">
        <div className="basis-3/4 md:basis-1/3 h-1 bg-[linear-gradient(270deg,rgba(71,143,149,0)_0%,#1C3F3A_100%)]" />
      </div>
      {children}
    </div>
  );
};

export default ProductLayout;
