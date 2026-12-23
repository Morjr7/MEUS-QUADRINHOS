import { muitasTentativas, passouDoLimite } from "@/lib/limite";
import { site } from "@/lib/site";

const semCache = { "Cache-Control": "no-store" };

/** Pergunta ao Mercado Pago como está o pagamento de um pedido. Devolve só a situação, sem dados pessoais. */
export async function GET(req: Request) {
  if (passouDoLimite(req, "status", 30)) return muitasTentativas();
  const n = new URL(req.url).searchParams.get("n") ?? "";
  if (!/^(MQ|DEMO)-[0-9A-F]{8}$/.test(n)) return Response.json({ erro: "Pedido inválido." }, { status: 400, headers: semCache });
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (site.demo || !token) return Response.json({ status: null }, { headers: semCache });
  try {
    const r = await fetch(`${process.env.MERCADOPAGO_API ?? "https://api.mercadopago.com"}/v1/payments/search?external_reference=${n}&sort=date_created&criteria=desc`, {
      headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(8000), cache: "no-store",
    });
    if (!r.ok) throw new Error(`Mercado Pago respondeu ${r.status}`);
    const d = (await r.json()) as { results?: { status?: string; external_reference?: string }[] };
    const s = (d.results ?? []).filter((x) => x.external_reference === n).map((x) => x.status);
    // Uma tentativa recusada não cancela o pedido: a pessoa ainda pode tentar de novo.
    const status = s.includes("approved") ? "pago" : s.some((x) => x === "refunded" || x === "charged_back") ? "cancelado" : "aguardando";
    return Response.json({ status, recusado: status === "aguardando" && s[0] === "rejected" }, { headers: semCache });
  } catch (x) {
    console.error("Falha ao consultar pagamento", n, x instanceof Error ? x.message : x);
    return Response.json({ erro: "Não foi possível consultar o pagamento agora." }, { status: 502, headers: semCache });
  }
}
