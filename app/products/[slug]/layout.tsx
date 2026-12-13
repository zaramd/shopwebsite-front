import { ReactNode } from "react";

const ProductLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="container px-0 flex flex-col gap-5 rounded-lg pb-5 bg-white pt-13 md:pt-0">
      {children}
    </div>
  );
};

export default ProductLayout;
