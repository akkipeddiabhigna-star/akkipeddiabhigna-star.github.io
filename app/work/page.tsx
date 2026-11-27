import type { Metadata } from "next";
import { Work } from "@/components/sections/work";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <Work />;
}
