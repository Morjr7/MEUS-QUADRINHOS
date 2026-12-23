"use client";
import { useEffect, useRef } from "react";
import type { Endereco } from "@/lib/store";
import { enderecoPorCep } from "@/lib/integracoes";
import { cepValido, mascaraCep, ufs } from "@/lib/validar";
import { Campo } from "./basicos";

export const enderecoVazio: Endereco = { cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "" };
export function validarEndereco(e: Endereco) {
  const x: Record<string, string> = {};
  if (!cepValido(e.cep)) x.cep = "Digite os 8 números do CEP.";
  if (!e.rua.trim()) x.rua = "Informe a rua.";
  if (!e.numero.trim()) x.numero = "Informe o número ou s/n.";
  if (!e.bairro.trim()) x.bairro = "Informe o bairro.";
  if (!e.cidade.trim()) x.cidade = "Informe a cidade.";
  if (!e.uf) x.uf = "Escolha o estado.";
  return x;
}
export function CamposEndereco({ e, set, erros }: { e: Endereco; set: (e: Endereco) => void; erros: Record<string, string> }) {
  // A consulta demora um pouco: ao chegar, parte do que está na tela agora e ignora respostas de um CEP antigo.
  const agora = useRef(e);
  useEffect(() => { agora.current = e; });
  const c = (k: keyof Endereco, rotulo: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Campo rotulo={rotulo} name={k} value={e[k]} erro={erros[k]} onChange={(ev) => {
      const novo = { ...e, [k]: k === "cep" ? mascaraCep(ev.target.value) : ev.target.value };
      set(novo);
      if (k === "cep" && cepValido(novo.cep)) void enderecoPorCep(novo.cep).then((x) => x && agora.current.cep === novo.cep && set({ ...agora.current, ...x }));
    }} {...extra} />
  );
  return (
    <div className="grid gap-4 sm:grid-cols-6">
      {c("cep", "CEP", { className: "sm:col-span-2", inputMode: "numeric", autoComplete: "postal-code", placeholder: "00000-000" })}
      {c("rua", "Rua", { className: "sm:col-span-4", autoComplete: "address-line1" })}
      {c("numero", "Número", { className: "sm:col-span-2" })}
      {c("complemento", "Complemento (opcional)", { className: "sm:col-span-4", autoComplete: "address-line2" })}
      {c("bairro", "Bairro", { className: "sm:col-span-2" })}
      {c("cidade", "Cidade", { className: "sm:col-span-3", autoComplete: "address-level2" })}
      <div><label htmlFor="uf" className="mb-1.5 block text-sm font-medium">Estado</label>
        <select id="uf" value={e.uf} onChange={(ev) => set({ ...e, uf: ev.target.value })} className="campo" autoComplete="address-level1" aria-invalid={!!erros.uf} aria-describedby={erros.uf ? "uf-erro" : undefined}><option value="">UF</option>{ufs.map((u) => <option key={u}>{u}</option>)}</select>
        {erros.uf && <p id="uf-erro" className="mt-1.5 text-sm text-red-soft">{erros.uf}</p>}</div>
    </div>
  );
}
