import Link from "next/link";
import { ReactNode } from "react";

interface PropsInterface {
  href: string;
  children?: ReactNode;
  className: string;
  disabled?: boolean;
}
const SafeLink = ({
  href,
  children,
  className,
  disabled = false,
}: PropsInterface) => {
  if (disabled) return <span className={className}>{children}</span>;
  else
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
};

export default SafeLink;
