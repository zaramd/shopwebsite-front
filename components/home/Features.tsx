import Image from "next/image";

const Features = () => {
  return (
    <div className="container">
      <div className="grid items-center justify-center gap-2.5 py-2.5 overflow-x-hidden md:flex flex-wrap md:justify-between">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="flex gap-0.5 items-center justify-center">
            <Image
              width="40"
              height="40"
              src="/images/outlineVerifyIcon.svg"
              alt="featurs"
              className="w-7.5 h-7.5 md:w-10 md:h-full"
            />
            <span className="font-normal text-xl leading-[146%] text-text-black text-nowrap">
              Guarantee of product authenticity
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
