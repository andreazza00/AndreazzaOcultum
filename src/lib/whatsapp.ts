import { WHATSAPP_NUMBER } from "@/data/site";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_MESSAGE = "Olá, Styverson! Vim pelo seu site e gostaria de agendar um atendimento.";

export function serviceMessage(serviceName: string, kind: "consulta" | "trabalho"): string {
  return kind === "consulta"
    ? `Olá, Styverson! Quero agendar uma consulta de ${serviceName}.`
    : `Olá, Styverson! Gostaria de saber mais sobre o trabalho ${serviceName}.`;
}
