import { ReactNode } from "react";

const ProductLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="container">
      <div>this is product layout </div>
      {children}
    </div>
  );
};

export default ProductLayout;
