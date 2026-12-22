import { estouro, janelas, predios, raios } from "./tracos";

/** Personagens e cenários originais da marca. Nenhum pertence a editoras. */

const V = "#e62429", A = "#0476bc";

/** Vigilante de capuz, em azul. Área 400 × 420. */
export function Vigilante() {
  return (
    <g>
      <path d="M-60 420L-20 330C20 296 52 280 66 240C70 130 128 34 206 6C286 40 338 130 340 240C352 284 392 300 432 334L470 420Z" fill={A} />
      <path d="M206 6C286 40 338 130 340 240C352 284 392 300 432 334L470 420H330C350 340 330 300 306 262C312 170 280 80 206 6Z" fill="#000" />
      <path d="M206 58C150 84 112 150 112 226C112 292 150 350 204 380C260 350 298 292 298 226C298 150 262 84 206 58Z" fill="#000" />
      <path d="M130 268C142 316 168 348 204 368C222 358 236 346 248 330L222 322L236 300L206 306L186 290L160 292Z" fill={A} />
      <path d="M176 326L206 332L234 324L208 342Z" fill="#000" />
      <path d="M124 214L188 238L182 256C154 260 132 246 124 214ZM288 214L224 238L230 256C258 260 280 246 288 214Z" fill="#fff" />
      <path d="M206 6L190 60L204 52ZM92 150L112 190L104 226L84 236ZM60 268L100 300L70 420H40ZM120 340L176 400L160 420H112Z" fill="#000" />
      <path d="M326 250C338 292 372 312 414 344L436 400L402 356C366 336 334 306 326 250Z" fill="#fff" opacity=".9" />
      <path d="M-60 420L-20 330C20 296 52 280 66 240L84 420Z" fill="url(#pt-preto)" opacity=".55" />
    </g>
  );
}

/** Heroína de capacete, em vermelho. Área 400 × 420. */
export function Piloto() {
  return (
    <g>
      <path d="M196 4C92 0 26 82 26 190C26 262 58 330 104 380L130 420H276L300 378C346 326 372 262 372 190C372 84 300 6 196 4Z" fill={V} />
      <path d="M196 4C300 6 372 84 372 190C372 262 346 326 300 378L276 420H232C286 340 330 260 316 160C306 88 262 34 196 4Z" fill="#000" />
      <path d="M168 5H226L216 176L198 196L180 176Z" fill="#000" />
      <path d="M182 5H200L198 176L190 168Z" fill="#fff" />
      <path d="M48 176L190 216H208L352 176L338 262L236 292L200 274L164 292L62 262Z" fill="#000" />
      <path d="M68 198L180 230L160 272L78 250ZM332 198L220 230L240 272L322 250Z" fill="#fff" />
      <path d="M68 198L180 230L176 240L72 212ZM332 198L220 230L224 240L328 212Z" fill="#000" opacity=".25" />
      <path d="M200 296L150 330L162 392H238L250 330Z" fill="#000" />
      <path d="M176 330H224M178 346H222M182 362H218" stroke={V} strokeWidth="6" />
      <path d="M60 110L120 60L88 130ZM40 290L104 312L88 344ZM96 40L132 22L116 56Z" fill="#000" />
      <path d="M26 190C26 262 58 330 104 380L130 420H150L96 300L60 270Z" fill="url(#hachura)" opacity=".8" />
      <path d="M356 150C366 220 350 290 312 344L330 268Z" fill={V} />
    </g>
  );
}

/** Figura de capa ao vento sobre um prédio. Área 400 × 420, pés em y=420. */
export function Sentinela({ cor = V }: { cor?: string }) {
  return (
    <g>
      <path d="M176 112C230 120 300 96 372 128C420 150 452 132 486 158C440 178 452 206 412 214C442 240 414 262 388 262C404 300 366 312 344 304C340 350 300 352 262 330L176 300Z" fill={cor} />
      <path d="M200 130C270 150 330 132 400 168C340 168 290 176 222 160ZM204 196C264 214 320 206 380 238C318 240 262 236 208 222ZM204 256C252 276 292 280 336 296C290 300 250 296 204 282Z" fill="#000" opacity=".6" />
      <path d="M156 42C158 14 204 12 206 42L204 74L196 90L240 108L258 180L232 246L216 240L228 186L216 160L212 238L236 330L240 408L256 420H214L204 340L182 268L164 342L150 420H108L126 404L132 326L150 238L144 160L120 196L132 252L112 256L90 190L122 108L166 90L158 74Z" fill="#000" />
      <path d="M156 42C158 14 204 12 206 42L200 34C190 24 172 26 164 38L160 74ZM122 108L166 90L170 96L130 116L100 190L116 250L112 256L90 190ZM150 238L144 262L140 330L132 404L116 420H108L126 404L132 326Z" fill="#fff" />
    </g>
  );
}

/** Espadachim em silhueta. Área 400 × 420. */
export function Espadachim() {
  return (
    <g>
      <path d="M-120 96L236 204L228 218L-128 110Z" fill="#fff" />
      <path d="M-120 96L236 204L233 209L-124 101Z" fill={V} />
      <path d="M196 60C200 28 250 28 252 64L282 50L262 78L290 84L254 96L248 112L292 134L330 196L296 236L300 290L352 372L388 420H330L268 330L236 300L200 344L148 372L120 420H70L112 350L164 318L186 262L184 206L150 196L148 178L208 176L216 118L204 104Z" fill="#000" />
      <path d="M252 104C300 96 340 118 400 96C380 126 340 138 296 130Z" fill={V} />
      <path d="M184 206L186 262L164 318L112 350L70 420H82L122 358L174 326L198 264L200 210Z" fill="#fff" />
    </g>
  );
}

const h1 = [90, 150, 110, 210, 130, 180, 90, 230, 140, 170, 120, 200, 100, 160];
const h2 = [60, 95, 45, 120, 80, 60, 140, 70, 110, 50, 90, 130, 60, 80];

function Quadro({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 1600 560" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <rect width="1600" height="560" fill="#000" />
      {children}
    </svg>
  );
}

export type Cena = "universo" | "sentinela" | "vigilante" | "piloto" | "espadachim" | "explosao";

export function CenaHeroi({ cena }: { cena: Cena }) {
  switch (cena) {
    case "universo":
      return (
        <Quadro>
          <path d="M760 0H1600V560H560Z" fill={A} />
          <path d="M760 0H1240L980 560H560Z" fill="url(#pt-preto)" opacity=".75" />
          <path d="M1300 0H1600V560H1110Z" fill={V} />
          <path d="M1300 0H1360L1170 560H1110Z" fill="#000" />
          <path d="M1480 0H1600V560H1400Z" fill="url(#pt-preto)" opacity=".7" />
          <g transform="translate(700 90) scale(1.13)"><Vigilante /></g>
          <g transform="translate(1160 40) scale(1.25)"><Piloto /></g>
          <path d="M740 0H770L570 560H530ZM820 0H828L628 560H612Z" fill="#fff" opacity=".9" />
        </Quadro>
      );
    case "sentinela":
      return (
        <Quadro>
          <path d={raios(1130, 230, 1100, 34, 0.4, 230)} fill="#3a0a0c" />
          <circle cx="1130" cy="240" r="205" fill={V} />
          <circle cx="1130" cy="240" r="205" fill="url(#pt-preto)" opacity=".3" />
          <g transform="translate(560 0)"><path d={predios(1040, 560, h1)} fill="#120304" /><path d={janelas(1040, 560, h1)} fill={V} opacity=".6" /></g>
          <path d="M930 452H1330L1310 560H950Z" fill="#000" /><path d="M930 452H1330L1327 466H933Z" fill="#fff" />
          <g transform="translate(930 32)"><Sentinela cor={A} /></g>
        </Quadro>
      );
    case "vigilante":
      return (
        <Quadro>
          <path d="M700 0H1600V560H540Z" fill="#052c45" />
          <path d="M700 0H1600V300L600 420Z" fill="url(#pt-azul)" opacity=".7" />
          <g transform="translate(560 0)"><path d={predios(1040, 560, h1.map((h) => h * 1.6))} fill={A} /><path d={predios(1040, 560, h2.map((h) => h * 2))} fill="#000" /><path d={janelas(1040, 560, h2.map((h) => h * 2))} fill="#fff" opacity=".7" /></g>
          <g transform="translate(960 40) scale(1.25)"><Vigilante /></g>
        </Quadro>
      );
    case "piloto":
      return (
        <Quadro>
          <path d="M700 0H1600V560H540Z" fill={A} />
          <path d={raios(1190, 280, 1000, 40, 0.5, 120)} fill="#000" opacity=".75" />
          <path d={estouro(1190, 280, 380, 250, 18)} fill="#fff" />
          <path d={estouro(1190, 280, 350, 232, 18)} fill="#000" />
          <g transform="translate(960 26) scale(1.18)"><Piloto /></g>
        </Quadro>
      );
    case "espadachim":
      return (
        <Quadro>
          <path d="M700 0H1600V560H540Z" fill="#e9e4d8" />
          <path d={raios(1160, 250, 1100, 70, 0.45, 220)} fill="#000" />
          <circle cx="1150" cy="250" r="190" fill={V} />
          <g transform="translate(930 60) scale(1.15)"><Espadachim /></g>
          <path d="M700 0H740L580 560H540Z" fill="#000" />
          <path d="M560 545H1600V560H560Z" fill="#000" />
        </Quadro>
      );
    case "explosao":
      return (
        <Quadro>
          <path d={raios(1130, 280, 1100, 30, 0.5, 100)} fill="#4a0b0e" />
          <path d={estouro(1130, 290, 420, 250, 17, 0.75)} fill={A} />
          <path d={estouro(1130, 280, 380, 225, 17, 0.75)} fill={V} />
          <path d={estouro(1130, 280, 380, 225, 17, 0.75)} fill="url(#pt-preto)" opacity=".25" />
        </Quadro>
      );
  }
}

/** Faixa do cabeçalho e dos banners internos. */
export function FaixaTopo() {
  return (
    <svg viewBox="0 0 1600 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <path d="M690 0H1230L1080 190H610Z" fill={A} />
      <path d="M690 0H880L760 190H610Z" fill="url(#pt-preto)" opacity=".8" />
      <path d="M930 0H948L850 190H812ZM760 0H768L700 190H680Z" fill="#000" />
      <path d="M1230 0H1600V190H1080Z" fill={V} />
      <path d="M1230 0H1262L1130 190H1080Z" fill="#000" />
      <path d="M1420 0H1600V190H1500Z" fill="url(#pt-preto)" opacity=".6" />
      <g transform="translate(950 -64) scale(.7)"><Vigilante /></g>
      <g transform="translate(1290 -30) scale(.76)"><Piloto /></g>
    </svg>
  );
}

export function FaixaCidade() {
  return (
    <svg viewBox="0 0 900 180" preserveAspectRatio="xMaxYMax slice" className="absolute inset-y-0 right-0 h-full w-[70%]" aria-hidden="true">
      <path d="M190 0H900V180H60Z" fill={A} />
      <path d="M190 0H480L330 180H60Z" fill="url(#pt-preto)" opacity=".85" />
      <g transform="translate(120 0)"><path d={predios(780, 180, h2.map((h) => h * 0.95))} fill="#02161f" /><path d={janelas(780, 180, h2.map((h) => h * 0.95))} fill={A} /></g>
      <path d="M560 0H900V180H420Z" fill="#000" opacity=".55" />
      <path d="M190 0H204L74 180H54ZM540 0H548L410 180H396Z" fill="#000" />
    </svg>
  );
}
