import type { ComponentType } from "react";
import type { ContentPropsMap } from "../types";
import { PromoBanner } from "./PromoBanner";

type ContentRegistry = {
  [K in keyof ContentPropsMap]: ComponentType<ContentPropsMap[K]>;
};

/** One entry per rich content type; TypeScript flags any missing type. */
export const contentRegistry: ContentRegistry = {
  promoBanner: PromoBanner,
};
