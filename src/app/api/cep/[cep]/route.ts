import { muitasTentativas, passouDoLimite } from "@/lib/limite";
import { ufs } from "@/lib/validar";

const curto = (v: unknown) => (typeof v === "string" ? v.slice(0, 120) : "");

/** Consulta o CEP no ViaCEP pelo servidor. Se o serviço falhar, a pessoa só preenche à mão. */
export async function GET(req: Request, { params }: { params: Promise<{ cep: string }> }) {
  if (passouDoLimite(req, "cep", 40)) return muitasTentativas();
  const cep = (await params).cep.replace(/\D/g, "");
  if (cep.length !== 8) return Response.json({ erro: "CEP inválido." }, { status: 400 });
  try {
    const r = await fetch(`${process.env.CEP_API ?? "https://viacep.com.br"}/ws/${cep}/json/`, { signal: AbortSignal.timeout(4000), next: { revalidate: 2_592_000 } });
    if (!r.ok) throw new Error(String(r.status));
    const d = (await r.json()) as Record<string, unknown>;
    if (d.erro || !ufs.includes(curto(d.uf))) return Response.json({ erro: "CEP não encontrado." }, { status: 404 });
    return Response.json({ rua: curto(d.logradouro), bairro: curto(d.bairro), cidade: curto(d.localidade), uf: curto(d.uf) });
  } catch {
    return Response.json({ erro: "Consulta de CEP indisponível." }, { status: 502 });
  }
}
