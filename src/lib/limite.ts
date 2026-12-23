/**
 * Freio simples contra abuso, por endereço de quem chama. Vale por instância do servidor;
 * com muito tráfego, use também a proteção da hospedagem.
 */
const janelas = new Map<string, { n: number; fim: number }>();

export function passouDoLimite(req: Request, rota: string, max: number, segundos = 60) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const agora = Date.now(), chave = `${rota}:${ip}`;
  if (janelas.size > 5000) for (const [k, v] of janelas) if (v.fim < agora) janelas.delete(k);
  const j = janelas.get(chave);
  if (!j || j.fim < agora) { janelas.set(chave, { n: 1, fim: agora + segundos * 1000 }); return false; }
  return ++j.n > max;
}
export const muitasTentativas = () => Response.json({ erro: "Muitas tentativas seguidas. Espere um minuto e tente de novo." }, { status: 429, headers: { "Retry-After": "60" } });
