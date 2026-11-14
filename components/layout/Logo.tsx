import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <span className="font-bold text-[32px] leading-10.75 bg-[radial-gradient(55.79%_55.79%_at_50%_44.21%,#4fb3bf_0%,#00838f_100%)] bg-clip-text text-transparent">
        LOGO
      </span>
    </Link>
  );
};

export default Logo;
