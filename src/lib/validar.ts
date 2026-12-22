export const emailValido = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const mascaraCep = (s: string) => s.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
export const cepValido = (s: string) => /^\d{5}-\d{3}$/.test(s);
export const ufs = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
/** Leva o foco ao primeiro campo com erro. */
export const focarErro = (erros: Record<string, string>) => {
  const id = Object.keys(erros)[0];
  if (id) requestAnimationFrame(() => document.getElementById(id)?.focus());
};
