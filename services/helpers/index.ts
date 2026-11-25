import { OriginalMediaInterface } from "../types";
import { ProductAttributeInterface } from "../types/ProductInterface";

export const makeFileUrl = (media: OriginalMediaInterface) => {
  return `${process.env.NEXT_PUBLIC_STORAGE_URL}${media?.path}${media.prefix}${media.separator}${media.name}.${media.extension}`;
};

export const getAttributeValue = (attribute: ProductAttributeInterface) => {
  switch (attribute.attribute.type) {
    case "SINGLE_OPTION":
    case "MULTIPLE_OPTION":
      return attribute.options.map(({ name_en }) => name_en).join(", ");
    case "BOOLEAN":
    case "TEXT":
    default:
      return attribute.value;
  }
};
