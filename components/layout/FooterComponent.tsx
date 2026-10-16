import FacebookIcon from "../icons/FacebookIcon";
import FooterRectangleLeft from "../icons/FooterRectangleLeft";
import InstagramIcon from "../icons/InstagramIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import TwitterIcon from "../icons/TwitterIcon";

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
      <div className="container grid gap-5 md:flex md:justify-between">
        {/* Address Section  */}
        <div className="grid gap-2.5 pt-25.5 md:pt-3.75">
          <span className="font-bold text-[32px] leading-10.75 text-main-trinity">
            LOGO
          </span>
          <span className="font-bold text-md leading-[100%] text-white/80">
            Address
          </span>
          <span className="font-normal text-md leading-[157%] text-white/80">
            Sample Address -Sample Address -Sample Address
          </span>
          <span className="font-normal text-md leading-[157%] text-white/80">
            Postal Code: 777777777
          </span>
          <span className="font-normal text-md leading-[157%] text-white/80">
            Contact Number: 363666636
          </span>
        </div>
        {/* Middle Section  */}
        <div className="grid gap-5 md:pt-25.5">
          <div className="grid md:grid-cols-3 items-center gap-5 md:gap-20">
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                Store Highlights
              </h3>
              <span className="font-normal text-md leading-[100%] text-white-80">
                About Us
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Rules and Regulations
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                User Privacy
              </span>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                Before Purchasing
              </h3>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Buying Guide
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Our 7-day guarantee
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Shipping Methods and Costs
              </span>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-md leading-[100%] text-white-80">
                After Purchase
              </h3>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Registration Guarantee
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Product Return Policy
              </span>
              <span className="font-normal text-md leading-[100%] text-white-80">
                Online Order Tracking
              </span>
            </div>
          </div>
          {/* Social Media Section */}
          <div className="flex gap-5 items-center justify-center text-text-white">
            <a href="/" target="_blank">
              <TwitterIcon />
            </a>
            <a href="/" target="_blank">
              <FacebookIcon />
            </a>
            <a href="/" target="_blank">
              <LinkedinIcon />
            </a>
            <a href="/" target="_blank">
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterComponent;
