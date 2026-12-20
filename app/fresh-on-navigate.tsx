"use client";

import { useRouter } from "next/navigation";
import { Fragment, type ReactNode } from "react";

/**
 * Next keeps recently visited pages alive (React Activity), so their state comes back
 * when you return. bfcacheId changes on every link/push navigation, so keying on it
 * resets the children when you arrive by a link, while browser Back/Forward still
 * restores them as you left them.
 */
export function FreshOnNavigate({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
