import type { Metadata } from "next";
import { DemoLanding } from "@/components/marketing/DemoLanding";
import { getDemo } from "@/data/demos";

const demo = getDemo("commerce-admin")!;

export const metadata: Metadata = {
  title: demo.title,
  description: demo.description,
  robots: { index: false, follow: false },
};

export default function CommerceAdminDemoPage() {
  return <DemoLanding demo={demo} />;
}
