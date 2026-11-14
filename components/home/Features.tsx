import { makeFileUrl } from "@/services/helpers";
import { FeatureType } from "@/services/types/HomeInterface";
import Image from "next/image";

interface PropsInterface {
  featureItems: FeatureType;
}

const Features = ({ featureItems }: PropsInterface) => {
  return (
    <div className="container">
      <div className="grid items-center justify-center gap-2.5 py-2.5 overflow-x-hidden md:flex flex-wrap md:justify-between">
        {featureItems.data.map((feature) => (
          <div
            key={feature.id}
            className="flex gap-0.5 items-center justify-center"
          >
            {feature.media[0] && (
              <Image
                width="40"
                height="40"
                src={makeFileUrl(feature.media[0])}
                alt="featurs"
                className="w-7.5 h-7.5 md:w-10 md:h-full"
              />
            )}
            <span className="font-normal text-xl leading-[146%] text-text-black text-nowrap">
              {feature.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
