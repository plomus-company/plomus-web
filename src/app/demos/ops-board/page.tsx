import type { Metadata } from "next";
import { DemoLanding } from "@/components/marketing/DemoLanding";
import { getDemo } from "@/data/demos";

const demo = getDemo("ops-board")!;

export const metadata: Metadata = {
  title: demo.title,
  description: demo.description,
  robots: { index: false, follow: false },
};

export default function OpsBoardDemoPage() {
  return <DemoLanding demo={demo} />;
}
