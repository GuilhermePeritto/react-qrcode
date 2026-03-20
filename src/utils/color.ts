export function isValidColor(color: string): boolean {
  if (!color) return false;
  // Validação bem simples por enquanto: aceita hex curto/longo ou palavras CSS comuns.
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color) || /^[a-zA-Z]+$/.test(color);
}

