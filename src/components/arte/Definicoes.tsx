import { CABECA_ARANHA } from "./Herois";

/** Padrões SVG compartilhados por capas e cenas. */
export function Definicoes() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="cabeca-aranha"><path d={CABECA_ARANHA} /></clipPath>
        {([["preto", "#000"], ["vermelho", "#e62429"], ["azul", "#0476bc"], ["branco", "#fff"]] as const).map(([id, cor]) => (
          <pattern key={id} id={`pt-${id}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="5" cy="5" r="2.7" fill={cor} />
          </pattern>
        ))}
        <pattern id="hachura" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)">
          <rect width="9" height="3" fill="#000" />
        </pattern>
      </defs>
    </svg>
  );
}
