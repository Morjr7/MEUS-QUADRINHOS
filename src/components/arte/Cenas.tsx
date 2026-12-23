import { Batman, HomemAranha, Superman } from "./Herois";
import { estouro, janelas, predios, raios } from "./tracos";

const V = "#e62429", A = "#0476bc", K = "#000";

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

export type Cena = "universo" | "superman" | "batman" | "aranha" | "espadachim" | "explosao";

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
          <g transform="translate(700 110) scale(1.08)"><Batman /></g>
          <g transform="translate(1130 50) scale(1.18)"><HomemAranha /></g>
          <path d="M740 0H770L570 560H530ZM820 0H828L628 560H612Z" fill="#fff" opacity=".9" />
        </Quadro>
      );
    case "superman":
      return (
        <Quadro>
          <path d={raios(1130, 230, 1100, 34, 0.4, 230)} fill="#3a0a0c" />
          <circle cx="1130" cy="240" r="205" fill="#efe9dc" />
          <circle cx="1130" cy="240" r="205" fill="url(#pt-preto)" opacity=".3" />
          <g transform="translate(560 0)"><path d={predios(1040, 560, h1)} fill="#120304" /><path d={janelas(1040, 560, h1)} fill={V} opacity=".6" /></g>
          <path d="M930 452H1330L1310 560H950Z" fill="#000" /><path d="M930 452H1330L1327 466H933Z" fill="#fff" />
          <g transform="translate(930 20) scale(1.04)"><Superman /></g>
        </Quadro>
      );
    case "batman":
      return (
        <Quadro>
          <path d="M700 0H1600V560H540Z" fill="#052c45" />
          <path d="M700 0H1600V300L600 420Z" fill="url(#pt-azul)" opacity=".7" />
          <g transform="translate(560 0)"><path d={predios(1040, 560, h1.map((h) => h * 1.6))} fill={A} /><path d={predios(1040, 560, h2.map((h) => h * 2))} fill="#000" /><path d={janelas(1040, 560, h2.map((h) => h * 2))} fill="#fff" opacity=".7" /></g>
          <g transform="translate(940 66) scale(1.2)"><Batman /></g>
        </Quadro>
      );
    case "aranha":
      return (
        <Quadro>
          <path d="M700 0H1600V560H540Z" fill={A} />
          <path d={raios(1190, 280, 1000, 40, 0.5, 120)} fill="#000" opacity=".75" />
          <path d={estouro(1190, 280, 380, 250, 18)} fill="#fff" />
          <path d={estouro(1190, 280, 350, 232, 18)} fill="#000" />
          <g transform="translate(958 40) scale(1.16)"><HomemAranha /></g>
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
/** Desenhada em px e presa à direita do conteúdo: os rostos caem sempre no espaço livre entre busca e botões. */
export function FaixaTopo() {
  return (
    <div className="caixa absolute inset-0" aria-hidden="true">
      <div className="relative h-full">
        <svg viewBox="0 0 900 176" width="900" height="176" className="absolute top-0 right-0 overflow-visible">
          <path d="M300 0H640L560 176H190Z" fill={A} />
          <path d="M300 0H440L330 176H190Z" fill="url(#pt-preto)" opacity=".8" />
          <path d="M452 0H468L386 176H354Z" fill={K} />
          <path d="M620 0H2400V176H530Z" fill={V} />
          <path d="M620 0H640L560 176H530Z" fill={K} />
          <path d="M850 0H2400V176H900Z" fill="url(#pt-preto)" opacity=".6" />
          <g transform="translate(352 12) scale(.46)"><Batman /></g>
          <g transform="translate(632 -8) scale(.52)"><HomemAranha /></g>
        </svg>
      </div>
    </div>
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
