import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Chat with me",
  description: "Chat with mes",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
