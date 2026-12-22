import { emailValido } from "@/lib/validar";

/** Recebe contato, newsletter e "avise-me". Envia por e-mail (Resend) quando as variáveis estiverem configuradas. */
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = JSON.parse((await req.text()).slice(0, 10_000)); } catch { return Response.json({ erro: "Mensagem inválida." }, { status: 400 }); }
  const t = (k: string, max: number) => (typeof b?.[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  if (t("site", 100)) return Response.json({ enviado: true }); // campo-isca: só robôs preenchem
  const email = t("email", 160), tipo = t("tipo", 20) || "contato", nome = t("nome", 120), assunto = t("assunto", 120), mensagem = t("mensagem", 4000);
  if (!emailValido(email)) return Response.json({ erro: "Digite um e-mail válido." }, { status: 400 });
  if (tipo === "contato" && (!nome || mensagem.length < 10)) return Response.json({ erro: "Preencha nome e mensagem." }, { status: 400 });
  const { RESEND_API_KEY: chave, CONTATO_PARA: para, CONTATO_DE: de } = process.env;
  if (!chave || !para || !de) return Response.json({ enviado: false, motivo: "nao-configurado" });
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: de, to: [para], reply_to: email, subject: `[${tipo}] ${(assunto || nome || email).replace(/[\r\n]+/g, " ")}`, text: `${nome}\n${email}\n${assunto}\n\n${mensagem}` }),
    });
    if (!r.ok) throw new Error(String(r.status));
    return Response.json({ enviado: true });
  } catch (x) {
    console.error("Falha ao enviar e-mail", x instanceof Error ? x.message : x);
    return Response.json({ erro: "Não conseguimos enviar agora. Tente de novo em instantes." }, { status: 502 });
  }
}
