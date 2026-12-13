"use client";
import { useSearchParams } from "next/navigation";
import { ReactNode } from "react";

interface PropsInterface {
  children: ReactNode;
  tabValue: string | null;
}
const ProductTabWrapper = ({ children, tabValue }: PropsInterface) => {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  return <div hidden={tab !== tabValue}>{children}</div>;
};

export default ProductTabWrapper;
