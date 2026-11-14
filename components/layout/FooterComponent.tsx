import Link from "next/link";
import FacebookIcon from "../icons/FacebookIcon";
import FooterRectangleLeft from "../icons/FooterRectangleLeft";
import InstagramIcon from "../icons/InstagramIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import TwitterIcon from "../icons/TwitterIcon";
import Logo from "./Logo";

const addressItems = [
  "Sample Address -Sample Address -Sample Address",
  "Postal Code: 777777777",
  "Contact Number: 363666636f",
];

const storeHighlightitems = [
  "About Us",
  "Rules and Regulations",
  " User Privacy",
];
const beforePurchasingItems = [
  "Buying Guide",
  "Our 7-day guarantee",
  "Shipping Methods and Costs",
];
const afterPurchasingItems = [
  "Registration Guarantee",
  "Product Return Policy",
  " Online Order Tracking",
];
const socialMediaItems = [
  {
    href: "/",
    icon: <TwitterIcon />,
  },
  {
    href: "/",
    icon: <FacebookIcon />,
  },
  {
    href: "/",
    icon: <LinkedinIcon />,
  },
  {
    href: "/",
    icon: <InstagramIcon />,
  },
];
const FooterComponent = () => {
  return (
    <div className="relative bg-main-primary mt-8 overflow-hidden pb-26 md:pb-5">
      <div className="absolute pointer-events-none w-[80%] md:w-[40%] h-13.5 top-0 left-[50%] translate-x-[-50%] bg-body flex">
        {/* Left corner*/}
        <FooterRectangleLeft />

        <div className="flex-1"></div>
        {/* Right Corner  */}
        <div className="scale-x-[-1]">
          <FooterRectangleLeft />
        </div>
      </div>
      <div className="container grid gap-5 md:flex md:justify-start md:gap-10">
        {/* Address Section  */}
        <div className="grid gap-2.5 pt-25.5 md:pt-3.75">
          <Logo />
          <span className="font-bold text-md leading-[100%] text-white/80">
            Address
          </span>
          {addressItems.map((item, i) => (
            <span
              key={i}
              className="font-normal text-md leading-[157%] text-white/80"
            >
              {item}
            </span>
          ))}
        </div>
        {/* Middle Section  */}
        <div className="grid gap-5 md:pt-25.5">
          <div className="grid md:grid-cols-3 items-center gap-5 md:gap-20">
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                Store Highlights
              </h3>
              {storeHighlightitems.map((item, i) => (
                <Link
                  key={i}
                  href="/"
                  className="font-normal text-md leading-[100%] text-white-80"
                >
                  {item}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                Before Purchasing
              </h3>
              {beforePurchasingItems.map((item, i) => (
                <Link
                  key={i}
                  href="/"
                  className="font-normal text-md leading-[100%] text-white-80"
                >
                  {item}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                After Purchase
              </h3>
              {afterPurchasingItems.map((item, i) => (
                <Link
                  key={i}
                  href="/"
                  className="font-normal text-md leading-[100%] text-white-80"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
          {/* Social Media Section */}
          <div className="flex gap-5 items-center justify-center text-text-white">
            {socialMediaItems.map((item, i) => (
              <Link href={item.href} key={i} target="_blank">
                {item.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterComponent;
