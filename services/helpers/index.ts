import { OriginalMediaInterface } from "../types";

export const makeFileUrl = (media: OriginalMediaInterface) => {
  return `${process.env.NEXT_PUBLIC_STORAGE_URL}${media?.path}${media.prefix}${media.separator}${media.name}.${media.extension}`;
};
