export const emailValido = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const mascaraCep = (s: string) => s.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
export const cepValido = (s: string) => /^\d{5}-\d{3}$/.test(s);
export const ufs = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
/** Leva o foco ao primeiro campo com erro. */
export const focarErro = (erros: Record<string, string>) => {
  const id = Object.keys(erros)[0];
  if (id) requestAnimationFrame(() => document.getElementById(id)?.focus());
};

/** (11) 99999-0000 ou (11) 3333-0000. */
export const mascaraTelefone = (s: string) => {
  let d = s.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length < 3) return d;
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ""}`;
};
export const telefoneValido = (s: string) => /^[1-9]{2}\d{8,9}$/.test(s.replace(/\D/g, ""));

const faixasCep: [number, string][] = [
  [19999, "SP"], [28999, "RJ"], [29999, "ES"], [39999, "MG"], [48999, "BA"], [49999, "SE"], [56999, "PE"], [57999, "AL"], [58999, "PB"], [59999, "RN"],
  [63999, "CE"], [64999, "PI"], [65999, "MA"], [68899, "PA"], [68999, "AP"], [69299, "AM"], [69399, "RR"], [69899, "AM"], [69999, "AC"], [72799, "DF"], [72999, "GO"],
  [73699, "DF"], [76799, "GO"], [76999, "RO"], [77999, "TO"], [78899, "MT"], [79999, "MS"], [87999, "PR"], [89999, "SC"], [99999, "RS"],
];
/** Estado correspondente ao CEP, pelas faixas dos Correios. */
export const ufDoCep = (cep: string) => {
  const n = Number(cep.slice(0, 5));
  return cepValido(cep) && n >= 1000 ? faixasCep.find(([fim]) => n <= fim)?.[1] : undefined;
};
