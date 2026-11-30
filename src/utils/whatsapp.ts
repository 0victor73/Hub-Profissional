/** Link de conversa no WhatsApp com mensagem já preenchida. */
export function buildWhatsAppLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
