import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Khalil Etana about projects, opportunities, and questions.",
};

export default function ContactPage() {
  return <main className="page-main"><Contact /></main>;
}
