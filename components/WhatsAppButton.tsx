import { MessageCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function WhatsAppButton() {
  const whatsapp = portfolioData.personal.whatsapp;

  // Do not display the button if no number is configured.
  if (!whatsapp) return null;

  // Remove +, spaces, and other non-digit characters.
  const phoneNumber = whatsapp.replace(/\D/g, "");

  // Validate the Ethiopian international number.
  if (!/^2519\d{8}$/.test(phoneNumber)) {
    return null;
  }

  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Khalil Etana on WhatsApp"
      title="Chat with me on WhatsApp"
      className="whatsapp-link"
    >
      <MessageCircle size={22} />
    </a>
  );
}
