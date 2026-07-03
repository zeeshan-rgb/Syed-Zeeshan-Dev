"use client";

import dynamic from "next/dynamic";
import { PageLoader } from "@/components/layout/PageLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

// Lazy-load the custom cursor on the client only (uses window/pointer APIs)
const CustomCursor = dynamic(
  () =>
    import("@/components/layout/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

/** Global client-side chrome: page loader, scroll progress bar, custom cursor. */
export function AppChrome() {
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <CustomCursor />
    </>
  );
}
