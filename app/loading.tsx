import Image from "next/image";

const loading = () => {
  return (
    <div className="h-[80vh] flex flex-col gap-2.5 items-center justify-center">
      <Image
        src="/images/loadingAnimation.svg"
        width={400}
        height={400}
        alt="not found"
        className="w-[60%] h-auto md:w-[30%]"
      />
    </div>
  );
};

export default loading;
