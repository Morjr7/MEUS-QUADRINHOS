/** Envio de e-mail pelo servidor (Resend). Só use em rotas de API. */
export async function enviarEmail({ assunto, texto, responderPara }: { assunto: string; texto: string; responderPara: string }): Promise<"enviado" | "nao-configurado" | "erro"> {
  const { RESEND_API_KEY: chave, CONTATO_PARA: para, CONTATO_DE: de } = process.env;
  if (!chave || !para || !de) return "nao-configurado";
  try {
    const r = await fetch(`${process.env.RESEND_API ?? "https://api.resend.com"}/emails`, {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: de, to: [para], reply_to: responderPara, subject: assunto.replace(/[\r\n]+/g, " "), text: texto }),
    });
    if (!r.ok) throw new Error(`Resend respondeu ${r.status}`);
    return "enviado";
  } catch (x) {
    console.error("Falha ao enviar e-mail", x instanceof Error ? x.message : x);
    return "erro";
  }
}
