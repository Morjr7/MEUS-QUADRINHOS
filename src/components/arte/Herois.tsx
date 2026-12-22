/**
 * Homenagens desenhadas para a loja a personagens da Marvel e da DC.
 * Os personagens pertencem às editoras: o uso comercial depende de licença.
 * Área de cada desenho: 400 × 420.
 */
const V = "#e62429", A = "#0476bc", B = "#efe9dc", K = "#000";
const r = (n: number) => Math.round(n * 10) / 10;

export const CABECA_ARANHA = "M200 6C98 6 42 88 46 188C50 288 122 388 200 412C278 388 350 288 354 188C358 88 302 6 200 6Z";

const FIOS = 18, CX = 200, CY = 236;
const ponto = (i: number, v: number) => {
  const a = (i / FIOS) * Math.PI * 2 - Math.PI / 2;
  return [r(CX + Math.cos(a) * v), r(CY + Math.sin(a) * v)];
};
const teia = [
  ...Array.from({ length: FIOS }, (_, i) => `M${CX} ${CY}L${ponto(i, 330).join(" ")}`),
  ...[26, 56, 92, 132, 176, 224, 278].map((v) =>
    `M${ponto(0, v).join(" ")}${Array.from({ length: FIOS }, (_, i) => `Q${ponto(i + 0.5, v * 0.85).join(" ")} ${ponto(i + 1, v).join(" ")}`).join("")}`),
].join("");

export function HomemAranha({ ombros = true }: { ombros?: boolean }) {
  return (
    <g>
      {ombros && (
        <>
          <path d="M-90 470C-60 388 40 372 120 330H280C360 372 460 388 490 470Z" fill={V} stroke={K} strokeWidth="8" />
          <path d="M-90 470C-60 400 -10 384 46 364L96 470ZM490 470C460 400 410 384 354 364L304 470Z" fill={A} />
          <path d="M120 330H280L320 356L200 440L80 356Z" fill={K} />
        </>
      )}
      <path d={CABECA_ARANHA} fill={V} />
      <g clipPath="url(#cabeca-aranha)">
        <path d="M250 0C330 60 340 220 262 420H420V0Z" fill="#8f0f14" />
        <path d={teia} fill="none" stroke={K} strokeWidth="4" />
      </g>
      <path d={CABECA_ARANHA} fill="none" stroke={K} strokeWidth="9" />
      <path d="M62 158C104 178 164 206 188 262C178 312 130 324 98 296C70 270 58 214 62 158ZM338 158C296 178 236 206 212 262C222 312 270 324 302 296C330 270 342 214 338 158Z" fill={K} />
      <path d="M80 188C116 204 154 226 170 262C160 292 130 298 110 280C90 260 80 226 80 188ZM320 188C284 204 246 226 230 262C240 292 270 298 290 280C310 260 320 226 320 188Z" fill="#fff" />
    </g>
  );
}

export function Batman({ ombros = true }: { ombros?: boolean }) {
  return (
    <g>
      {ombros && (
        <>
          <path d="M-90 470C-50 370 40 350 96 296H304C360 350 450 370 490 470Z" fill={K} stroke="#4db4f0" strokeWidth="4" />
          <path d="M-60 470C-30 400 30 378 88 336L60 470ZM110 350L170 420L150 470H96Z" fill={A} />
        </>
      )}
      <path d="M92 -34L134 74C164 58 236 58 266 74L308 -34L332 136C346 216 338 280 306 336L250 402H150L94 336C62 280 54 216 68 136Z" fill={K} stroke="#4db4f0" strokeWidth="4" strokeLinejoin="round" />
      <path d="M96 -4L124 84L104 130L88 120ZM84 158L128 112L148 92L172 88L152 150L164 206L104 200ZM86 220L120 236L112 292L98 280Z" fill={A} />
      <path d="M124 280L172 268L200 300L228 268L276 280L266 336L236 380H164L134 336Z" fill={B} />
      <path d="M228 268L276 280L266 336L236 380H208L240 340Z" fill={A} />
      <path d="M160 338L200 328L240 338L200 342ZM184 362H216L210 368H190Z" fill={K} />
      <path d="M108 206L184 238L176 258C146 260 118 244 108 206ZM292 206L216 238L224 258C254 260 282 244 292 206Z" fill="#fff" />
      <path d="M200 206L212 256L200 290L188 256Z" fill={A} />
    </g>
  );
}

export function Superman() {
  return (
    <g>
      <path d="M116 100C60 150 20 270 -10 400L60 372L104 408L150 380H230L276 408L330 366L410 392C380 260 310 150 244 100Z" fill={V} stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M104 190L40 366L84 384L126 250ZM256 190L322 352L288 390L236 250Z" fill="#8f0f14" />
      <path d="M118 104L160 88H200L242 104L272 176L250 246L226 240L236 180L222 158L216 236L226 300L222 420H188L180 290L172 420H138L134 300L144 236L138 158L124 180L134 240L110 246L88 176Z" fill={A} stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M200 88L242 104L272 176L250 246L232 241L250 178L222 134L212 230L226 300L222 420H206L200 270Z" fill="#034a77" />
      <path d="M143 232H217L222 262L186 296H174L138 262Z" fill={V} /><path d="M142 228H218V240H142Z" fill={B} />
      <path d="M136 352L176 360L172 420H138ZM184 360L224 352L222 420H188Z" fill={V} />
      <path d="M108 238L136 232L138 252L116 262ZM224 232L252 238L244 262L222 252Z" fill={B} />
      <path d="M152 112H208L224 134L180 184L136 134Z" fill={V} stroke={B} strokeWidth="5" strokeLinejoin="round" />
      <path d="M200 120H166C152 122 152 140 168 142L188 145C196 148 192 156 184 156H168L180 172C200 168 212 140 192 134L172 130C168 128 170 126 174 126H196Z" fill={B} />
      <path d="M154 42C156 8 204 8 206 42L202 74L188 92H172L158 74Z" fill={B} stroke={K} strokeWidth="5" />
      <path d="M150 50C146 0 214 0 210 50L202 34C194 26 184 32 180 26C184 38 178 40 176 32L160 36Z" fill={K} />
      <path d="M162 50H176M184 50H198M172 76H188" stroke={K} strokeWidth="4" /><path d="M190 60L202 56L200 74L188 90Z" fill="#c9bfa9" />
    </g>
  );
}
