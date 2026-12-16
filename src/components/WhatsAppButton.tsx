import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/whatsapp";

type Props = {
  message: string;
  children?: React.ReactNode;
  variant?: "solid" | "outline";
  small?: boolean;
};

export default function WhatsAppButton({ message, children = "Agendar pelo WhatsApp", variant = "solid", small }: Props) {
  return (
    <a
      className={`btn btn-${variant}${small ? " btn-small" : ""}`}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon size={small ? 16 : 20} />
      <span>{children}</span>
    </a>
  );
}
