import { enviarEmail } from "@/lib/email";
import { muitasTentativas, passouDoLimite } from "@/lib/limite";
import { emailValido } from "@/lib/validar";

/** Recebe contato, newsletter e "avise-me". Envia por e-mail (Resend) quando as variáveis estiverem configuradas. */
export async function POST(req: Request) {
  if (passouDoLimite(req, "contato", 20)) return muitasTentativas();
  let b: Record<string, unknown>;
  try { b = JSON.parse((await req.text()).slice(0, 10_000)); } catch { return Response.json({ erro: "Mensagem inválida." }, { status: 400 }); }
  const t = (k: string, max: number) => (typeof b?.[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  if (t("site", 100)) return Response.json({ enviado: true }); // campo-isca: só robôs preenchem
  const email = t("email", 160), tipo = t("tipo", 20) || "contato", nome = t("nome", 120), assunto = t("assunto", 120), mensagem = t("mensagem", 4000);
  if (!emailValido(email)) return Response.json({ erro: "Digite um e-mail válido." }, { status: 400 });
  if (tipo === "contato" && (!nome || mensagem.length < 10)) return Response.json({ erro: "Preencha nome e mensagem." }, { status: 400 });
  const r = await enviarEmail({ assunto: `[${tipo}] ${assunto || nome || email}`, texto: `${nome}\n${email}\n${assunto}\n\n${mensagem}`, responderPara: email });
  if (r === "nao-configurado") return Response.json({ enviado: false, motivo: r });
  if (r === "erro") return Response.json({ erro: "Não conseguimos enviar agora. Tente de novo em instantes." }, { status: 502 });
  return Response.json({ enviado: true });
}
