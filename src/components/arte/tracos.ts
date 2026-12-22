/** Geradores determinísticos de traços (mesmo resultado no servidor e no navegador). */
const r = (n: number) => Math.round(n * 10) / 10;

export function raios(cx: number, cy: number, raio: number, n: number, abertura = 0.4, inicio = 0) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const varia = 0.6 + ((i * 7) % 5) / 6;
    const a = (i / n) * Math.PI * 2;
    const m = (Math.PI / n) * abertura * varia;
    const s = inicio * (0.85 + ((i * 11) % 7) / 14);
    d += `M${r(cx + Math.cos(a) * s)} ${r(cy + Math.sin(a) * s)}L${r(cx + Math.cos(a - m) * raio)} ${r(cy + Math.sin(a - m) * raio)}L${r(cx + Math.cos(a + m) * raio)} ${r(cy + Math.sin(a + m) * raio)}Z`;
  }
  return d;
}

export function estouro(cx: number, cy: number, fora: number, dentro: number, pontas: number, achatar = 1) {
  const p: string[] = [];
  for (let i = 0; i < pontas * 2; i++) {
    const a = (i / (pontas * 2)) * Math.PI * 2 - Math.PI / 2;
    const v = i % 2 ? dentro : fora * (0.82 + ((i * 5) % 7) / 24);
    p.push(`${r(cx + Math.cos(a) * v)} ${r(cy + Math.sin(a) * v * achatar)}`);
  }
  return `M${p.join("L")}Z`;
}

export function espiral(cx: number, cy: number, raio: number, voltas: number) {
  const p: string[] = [];
  const n = voltas * 28;
  for (let i = 0; i <= n; i++) {
    const a = (i / 28) * Math.PI * 2;
    const v = (i / n) ** 1.25 * raio;
    p.push(`${r(cx + Math.cos(a) * v)} ${r(cy + Math.sin(a) * v)}`);
  }
  return `M${p.join("L")}`;
}

export function predios(largura: number, base: number, alturas: number[]) {
  const w = largura / alturas.length;
  let d = `M0 ${base}`;
  alturas.forEach((h, i) => {
    const x = r(i * w), x2 = r((i + 1) * w), y = base - h;
    d += i % 4 === 1
      ? `L${x} ${y}L${r(x + w * 0.3)} ${y}L${r(x + w * 0.3)} ${y - 18}L${r(x + w * 0.48)} ${y - 18}L${r(x + w / 2)} ${y - 58}L${r(x + w * 0.52)} ${y - 18}L${r(x + w * 0.7)} ${y - 18}L${r(x + w * 0.7)} ${y}L${x2} ${y}`
      : i % 4 === 3 ? `L${x} ${y}L${x2} ${y - 22}` : `L${x} ${y}L${x2} ${y}`;
  });
  return `${d}L${largura} ${base}Z`;
}

export function janelas(largura: number, base: number, alturas: number[]) {
  const w = largura / alturas.length;
  let d = "";
  alturas.forEach((h, i) => {
    for (let l = 0; l < Math.floor((h - 24) / 20); l++)
      for (let c = 0; c < 3; c++)
        if ((i * 13 + l * 7 + c * 5) % 6 === 0) d += `M${r(i * w + w * (0.2 + c * 0.24))} ${r(base - h + 16 + l * 20)}h${r(w * 0.12)}v8h-${r(w * 0.12)}z`;
  });
  return d;
}
