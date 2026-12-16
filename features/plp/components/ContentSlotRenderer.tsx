import type { ComponentType } from "react";
import type { ContentPropsMap, ContentSlot, ContentType } from "../types";
import { contentRegistry } from "./contentRegistry";

function renderContent<K extends ContentType>(
  type: K,
  props: ContentPropsMap[K],
) {
  const Component: ComponentType<ContentPropsMap[K]> = contentRegistry[type];
  return <Component {...props} />;
}

export function ContentSlotRenderer({ slot }: { slot: ContentSlot }) {
  return renderContent(slot.type, slot.props);
}
