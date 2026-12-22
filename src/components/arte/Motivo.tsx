import type { Motivo as Nome } from "@/lib/types";
import { espiral, estouro, janelas, predios, raios } from "./tracos";

export interface Cores { fundo: string; forma: string; destaque: string; tinta: string }

const alturas = [120, 190, 90, 150, 215, 100, 170];

/** Ilustrações originais de capa, em área de 300 × 450. */
export function Motivo({ nome, c }: { nome: Nome; c: Cores }) {
  switch (nome) {
    case "cidade":
      return (
        <g>
          <circle cx="205" cy="190" r="88" fill={c.destaque} />
          <circle cx="205" cy="190" r="88" fill="url(#hachura)" opacity=".18" />
          <path d={predios(300, 450, alturas.map((h) => h + 60))} fill={c.forma} />
          <path d={predios(300, 450, [80, 60, 140, 95, 70, 165, 60])} fill={c.tinta} />
          <path d={janelas(300, 450, [80, 60, 140, 95, 70, 165, 60])} fill={c.destaque} />
        </g>
      );
    case "espiral":
      return (
        <g fill="none" strokeLinecap="round">
          <path d={espiral(150, 270, 250, 6)} stroke={c.forma} strokeWidth="24" />
          <path d={espiral(150, 270, 250, 6)} stroke={c.tinta} strokeWidth="6" />
          <circle cx="150" cy="270" r="13" fill={c.destaque} />
        </g>
      );
    case "mascara":
      return (
        <g>
          <path d={raios(150, 275, 420, 26, 0.45, 130)} fill={c.forma} />
          <path d="M150 165C92 160 62 200 60 262C60 330 100 390 150 408C200 390 240 330 240 262C238 200 208 160 150 165Z" fill={c.tinta} />
          <path d="M150 165C92 160 62 200 60 262C60 330 100 390 150 408Z" fill={c.destaque} />
          <path d="M78 262L136 284L128 306C104 308 84 292 78 262Z" fill={c.tinta} />
          <path d="M222 262L164 284L172 306C196 308 216 292 222 262Z" fill={c.destaque} />
          <path d="M150 340L122 352L150 362L178 352Z" fill={c.forma} />
          <path d="M96 180L132 250L118 190ZM76 330L112 344L92 356Z" fill={c.tinta} />
        </g>
      );
    case "raio":
      return (
        <g>
          <path d={raios(165, 250, 460, 20, 0.5, 60)} fill={c.forma} />
          <path d="M196 120L78 292L142 288L98 450L240 236L170 242L228 120Z" fill={c.tinta} transform="translate(9 9)" />
          <path d="M196 120L78 292L142 288L98 450L240 236L170 242L228 120Z" fill={c.destaque} />
        </g>
      );
    case "espada":
      return (
        <g>
          <circle cx="150" cy="270" r="118" fill={c.forma} />
          <path d="M40 190L276 262L262 280L34 214Z" fill={c.tinta} opacity=".9" />
          <g transform="rotate(24 150 280)">
            <path d="M136 90L150 62L164 90V330H136Z" fill={c.destaque} />
            <path d="M150 62L164 90V330H150Z" fill={c.tinta} opacity=".45" />
            <path d="M92 326H208L198 348H102Z" fill={c.tinta} />
            <path d="M140 348H160V424H140Z" fill={c.tinta} />
            <circle cx="150" cy="434" r="14" fill={c.destaque} />
          </g>
        </g>
      );
    case "planeta":
      return (
        <g>
          {[[40, 170], [250, 140], [272, 330], [60, 390], [120, 145], [215, 420]].map(([x, y], i) => (
            <path key={i} d={estouro(x, y, 9, 2.4, 4)} fill={c.destaque} />
          ))}
          <circle cx="150" cy="275" r="92" fill={c.forma} />
          <path d="M150 183A92 92 0 0 1 150 367C200 330 205 225 150 183Z" fill={c.tinta} />
          <path d="M66 240H190M60 268H200M64 298H196" stroke={c.tinta} strokeWidth="7" />
          <path d="M62 300C-20 345 5 372 120 335C230 300 330 230 290 210C275 202 250 212 236 222C300 215 230 270 135 302C60 328 25 325 66 288Z" fill={c.destaque} />
        </g>
      );
    case "olho":
      return (
        <g>
          <path d={raios(150, 275, 420, 40, 0.35, 120)} fill={c.forma} />
          <path d="M14 275C70 185 230 185 286 275C230 362 70 362 14 275Z" fill={c.destaque} />
          <path d="M14 275C70 170 230 170 286 275C230 205 70 205 14 275Z" fill={c.tinta} />
          <circle cx="150" cy="272" r="56" fill={c.forma} />
          <circle cx="150" cy="272" r="28" fill={c.tinta} />
          <path d={raios(150, 272, 54, 18, 0.4, 30)} fill={c.tinta} />
          <circle cx="168" cy="252" r="9" fill={c.destaque} />
        </g>
      );
    case "explosao":
      return (
        <g>
          <path d={raios(150, 280, 460, 24, 0.5, 90)} fill={c.forma} />
          <path d={estouro(158, 290, 158, 84, 13)} fill={c.tinta} />
          <path d={estouro(150, 280, 152, 80, 13)} fill={c.destaque} />
          <path d={estouro(150, 280, 96, 48, 11)} fill={c.forma} />
          <path d={estouro(150, 280, 48, 22, 9)} fill={c.tinta} />
        </g>
      );
    case "onda":
      return (
        <g>
          <circle cx="205" cy="190" r="56" fill={c.destaque} />
          <path d="M0 450V290C40 170 150 150 214 226C176 210 146 222 140 254C136 290 176 316 300 296V450Z" fill={c.forma} />
          <path d="M0 330C42 226 110 180 190 210C130 206 100 250 112 294C126 344 200 356 300 332V356C190 384 100 364 86 306C76 266 96 230 118 216C60 236 24 292 0 370Z" fill={c.destaque} />
          <path d="M0 450V396C60 352 110 410 160 392C210 374 250 392 300 372V450Z" fill={c.tinta} />
        </g>
      );
    case "montanha":
      return (
        <g>
          <circle cx="92" cy="205" r="52" fill={c.destaque} />
          <path d="M-20 450L92 236L136 300L196 176L330 450Z" fill={c.forma} />
          <path d="M196 176L330 450H214L186 344L206 290L180 262Z" fill={c.tinta} />
          <path d="M196 176L232 250L208 238L196 262L180 236L164 246Z" fill={c.destaque} />
          <path d="M0 450V404L70 372L150 420L230 380L300 412V450Z" fill={c.tinta} />
        </g>
      );
    case "chama":
      return (
        <g>
          <path d={raios(150, 330, 460, 22, 0.42, 130)} fill={c.forma} />
          <path d="M150 128C162 192 232 210 236 312C240 386 200 430 150 432C100 430 58 386 64 312C68 270 96 256 98 214C118 232 122 250 120 268C144 236 150 190 150 128Z" fill={c.destaque} />
          <path d="M156 232C160 276 204 296 200 350C198 396 176 424 150 426C122 424 100 398 102 356C104 330 118 322 120 300C132 310 134 322 132 334C150 306 156 276 156 232Z" fill={c.tinta} />
        </g>
      );
    case "capa":
      return (
        <g>
          <path d={raios(150, 210, 440, 22, 0.45, 40)} fill={c.forma} />
          <path d="M118 222C70 260 20 330 -10 440L46 420L70 450H232L252 418L312 446C290 340 236 262 182 222Z" fill={c.destaque} />
          <path d="M118 222L84 450H112L132 250ZM182 222L212 450H190L168 250Z" fill={c.tinta} opacity=".55" />
          <path d="M128 172C128 144 172 144 172 172L168 200L206 224L196 320L176 330L180 450H154L150 372L146 450H120L124 330L104 320L94 224L132 200Z" fill={c.tinta} />
        </g>
      );
    case "teia":
      return (
        <g stroke={c.forma} strokeWidth="4" fill="none">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <path key={i} d={`M150 280L${Math.round(150 + Math.cos(a) * 340)} ${Math.round(280 + Math.sin(a) * 340)}`} />;
          })}
          {[50, 95, 145, 200, 260].map((v) => (
            <path key={v} d={`M${Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return `${Math.round(150 + Math.cos(a) * v)} ${Math.round(280 + Math.sin(a) * v)}`;
            }).join("L")}Z`} />
          ))}
          <path d="M90 246L142 282L134 322C108 320 92 290 90 246ZM210 246L158 282L166 322C192 320 208 290 210 246Z" fill={c.destaque} stroke={c.tinta} strokeWidth="9" />
        </g>
      );
    case "cristal":
      return (
        <g>
          <path d={raios(150, 280, 440, 18, 0.35, 120)} fill={c.forma} />
          <path d="M150 140L222 240L150 432L78 240Z" fill={c.destaque} />
          <path d="M150 140L222 240L150 432V262Z" fill={c.tinta} />
          <path d="M78 240L150 262L222 240L150 140Z" fill={c.forma} opacity=".85" />
          <path d="M52 300L78 338L52 402L28 338ZM246 312L270 346L246 404L224 346Z" fill={c.destaque} />
        </g>
      );
    case "janela":
      return (
        <g>
          <path d="M20 140H176L150 270H20Z" fill={c.forma} />
          <path d="M190 140H280V270H164Z" fill={c.destaque} />
          <path d="M20 284H120L92 436H20Z" fill={c.destaque} />
          <path d="M134 284H280V436H106Z" fill={c.forma} />
          <path d="M60 270V222C60 190 112 190 112 222V270ZM222 436V360C222 322 262 322 262 360V436Z" fill={c.tinta} />
          <circle cx="236" cy="196" r="22" fill={c.tinta} />
          <path d="M20 390L66 340L104 370L92 436H20Z" fill={c.tinta} />
          <path d={estouro(172, 350, 34, 16, 9)} fill={c.destaque} />
        </g>
      );
    case "caveira":
      return (
        <g>
          <path d={raios(150, 270, 440, 30, 0.35, 140)} fill={c.forma} />
          <path d="M150 158C80 158 48 206 52 262C54 300 78 312 82 336L92 392H208L218 336C222 312 246 300 248 262C252 206 220 158 150 158Z" fill={c.destaque} />
          <path d="M150 158C220 158 252 206 248 262C246 300 222 312 218 336L208 392H180L190 330C214 290 220 210 150 158Z" fill={c.tinta} opacity=".8" />
          <path d="M84 244L136 262L128 304C98 310 82 284 84 244ZM216 244L164 262L172 304C202 310 218 284 216 244ZM150 306L138 336H162Z" fill={c.tinta} />
          <path d="M112 352V392M131 354V392M150 354V392M169 354V392M188 352V392" stroke={c.tinta} strokeWidth="6" />
        </g>
      );
  }
}
