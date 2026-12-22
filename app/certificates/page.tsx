import type { Metadata } from "next";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Certificates and education documented in Khalil Etana’s portfolio.",
};

export default function CertificatesPage() {
  return <main className="page-main"><Experience /></main>;
}
