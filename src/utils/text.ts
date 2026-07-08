export function normalizeFoodText(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ç/g, "c")
    .trim()
    .replace(/\s+/g, " "); // Replace multiple spaces with a single space
}
