import { ReactNode } from "react";

const ProductLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <div>this is product layout </div>
      {children}
    </div>
  );
};

export default ProductLayout;
