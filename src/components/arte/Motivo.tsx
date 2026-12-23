import type { Motivo as Nome } from "@/lib/types";
import { Batman, HomemAranha, Superman } from "./Herois";
import { MotivoExtra } from "./MotivosExtras";
import { espiral, estouro, janelas, predios, raios } from "./tracos";

export interface Cores { fundo: string; forma: string; destaque: string; tinta: string }

const alturas = [120, 190, 90, 150, 215, 100, 170];

/** Ilustrações de capa feitas para a loja, em área de 300 × 450. */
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
    case "aranha":
      return <g><path d={raios(150, 290, 460, 24, 0.45, 60)} fill={c.forma} /><g transform="translate(16 166) scale(.67)"><HomemAranha /></g></g>;
    case "morcego":
      return <g><circle cx="150" cy="270" r="138" fill={c.destaque} /><g transform="translate(20 176) scale(.65)"><Batman /></g></g>;
    case "superman":
      return <g><path d={raios(150, 270, 460, 24, 0.45, 40)} fill={c.forma} /><circle cx="150" cy="270" r="112" fill="#efe9dc" stroke={c.tinta} strokeWidth="6" /><g transform="translate(16 150) scale(.74)"><Superman /></g></g>;
    case "escudo":
      return (
        <g>
          <path d={raios(150, 285, 460, 24, 0.45, 100)} fill={c.forma} />
          <g stroke="#000" strokeWidth="5"><circle cx="150" cy="285" r="132" fill="#e62429" /><circle cx="150" cy="285" r="103" fill="#efe9dc" /><circle cx="150" cy="285" r="75" fill="#e62429" /><circle cx="150" cy="285" r="48" fill="#0476bc" /></g>
          <path d="M150 241L160 271H192L166 290L176 320L150 301L124 320L134 290L108 271H140Z" fill="#fff" />
          <path d="M150 153A132 132 0 0 1 282 285L150 285Z" fill="#fff" opacity=".18" />
        </g>
      );
    case "martelo":
      return (
        <g>
          <path d={raios(150, 230, 460, 20, 0.5, 60)} fill={c.forma} />
          <path d="M40 130L84 220L62 222L112 330L20 250L46 246ZM262 120L230 210L252 214L214 320L292 238L268 236Z" fill="#4db4f0" />
          <g transform="rotate(-14 150 290)" stroke="#000" strokeWidth="6" strokeLinejoin="round">
            <path d="M138 290H162V426H138Z" fill="#7a2a1c" /><path d="M138 312L162 326M138 344L162 358M138 376L162 390" />
            <path d="M66 204L82 186H218L234 204V276L218 294H82L66 276Z" fill="#efe9dc" /><path d="M66 204H234V276H66Z" fill="#a9a391" /><path d="M96 204H204V276H96Z" fill="#efe9dc" />
            <path d="M150 218L172 258H128Z" fill="none" /><circle cx="150" cy="436" r="11" fill="#efe9dc" />
          </g>
        </g>
      );
    case "ferro":
      return (
        <g>
          <path d={raios(150, 285, 460, 26, 0.45, 110)} fill={c.forma} />
          <path d="M150 150C84 150 50 194 52 262L64 344L104 408H196L236 344L248 262C250 194 216 150 150 150Z" fill="#e62429" stroke="#000" strokeWidth="7" />
          <path d="M150 150C216 150 250 194 248 262L236 344L196 408H176L214 330L222 250Z" fill="#8f0f14" />
          <path d="M96 198L126 212L136 236H164L174 212L204 198L216 262L206 340L178 390H122L94 340L84 262Z" fill="#efe9dc" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
          <path d="M96 268L138 280L136 292L100 286ZM204 268L162 280L164 292L200 286Z" fill="#fff" stroke="#000" strokeWidth="6" />
          <path d="M122 344H178M94 340L122 344L132 388M206 340L178 344L168 388" fill="none" stroke="#000" strokeWidth="5" />
          <path d="M36 254H54V318H42ZM264 254H246V318H258Z" fill="#e62429" stroke="#000" strokeWidth="5" />
        </g>
      );
    case "garras":
      return (
        <g>
          <circle cx="150" cy="285" r="124" fill={c.forma} stroke={c.destaque} strokeWidth="20" />
          <path d="M66 196L94 178L150 256L206 178L234 196L176 285L234 374L206 392L150 314L94 392L66 374L124 285Z" fill={c.destaque} />
          <g fill="#e62429" stroke={c.tinta} strokeWidth="6"><path d="M236 124C190 210 120 320 36 420C82 300 150 200 236 124Z" /><path d="M276 150C234 246 164 350 84 442C126 326 190 228 276 150Z" /><path d="M306 192C274 280 208 374 136 456C176 352 234 262 306 192Z" /></g>
        </g>
      );
    case "amazona":
      return (
        <g>
          <path d={raios(150, 270, 460, 24, 0.45, 80)} fill={c.forma} />
          <path d="M150 142C70 140 60 216 52 280C44 340 10 360 14 410C50 440 84 416 100 440H214C236 412 268 440 290 402C292 356 256 338 248 280C240 214 230 140 150 142Z" fill="#000" />
          <path d="M104 214C104 176 196 176 196 214L192 292L166 336H134L108 292Z" fill="#efe9dc" /><path d="M166 196C196 196 196 206 196 214L192 292L166 336H150L176 280Z" fill="#c9bfa9" />
          <path d="M132 330H168V366L236 392L250 450H50L64 392L132 366Z" fill="#efe9dc" /><path d="M66 418C110 392 190 392 234 418L240 450H60Z" fill="#e62429" /><path d="M92 412L150 440L208 412L190 446L150 458L110 446Z" fill="#efe9dc" stroke="#000" strokeWidth="4" />
          <path d="M100 224L150 198L200 224L198 242L150 222L102 242Z" fill="#efe9dc" stroke="#000" strokeWidth="5" /><path d="M150 200L154 211H166L156 218L160 230L150 222L140 230L144 218L134 211H146Z" fill="#e62429" />
          <path d="M114 254L142 260M186 254L158 260" stroke="#000" strokeWidth="7" /><path d="M136 306Q150 298 164 306Q150 318 136 306Z" fill="#e62429" />
        </g>
      );
    case "demolidor":
      return (
        <g>
          <path d={predios(300, 450, alturas)} fill={c.forma} />
          <path d="M92 210L78 142L124 178C140 172 160 172 176 178L222 142L208 210L228 270L214 350L172 410H128L86 350L72 270Z" fill="#e62429" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
          <path d="M150 174C160 172 170 174 176 178L222 142L208 210L228 270L214 350L172 410H150L196 330L190 230Z" fill="#8f0f14" />
          <path d="M98 324L134 312L150 330L166 312L202 324L196 352L168 396H132L104 352Z" fill="#efe9dc" /><path d="M128 358Q150 348 172 358" fill="none" stroke="#000" strokeWidth="5" />
          <path d="M88 258L138 280L130 300C104 302 90 286 88 258ZM212 258L162 280L170 300C196 302 210 286 212 258Z" fill="#000" /><path d="M98 272L128 284L124 292C110 292 102 284 98 272ZM202 272L172 284L176 292C190 292 198 284 202 272Z" fill="#ff5257" />
        </g>
      );
    case "joias":
      return (
        <g>
          <path d={raios(150, 300, 460, 26, 0.45, 60)} fill={c.forma} />
          <path d="M80 236V190Q92 176 104 190V178Q117 162 130 178V172Q144 156 158 172V180Q171 166 184 180V262L214 236Q236 232 232 256L196 320V360L212 450H84L98 360L74 310Z" fill="#efe9dc" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
          <path d="M104 190V244M130 178V244M158 180V244M80 246H184M98 360H196M94 384H202" stroke="#000" strokeWidth="5" />
          {[[92, 260, "#e62429", 9], [117, 256, "#0476bc", 9], [144, 256, "#e62429", 9], [171, 260, "#4db4f0", 9], [212, 258, "#0476bc", 9], [138, 312, "#e62429", 22]].map(([x, y, cor, t], i) => (
            <path key={i} d={`M${x} ${Number(y) - Number(t)}l${t} ${t}l-${t} ${t}l-${t} -${t}Z`} fill={String(cor)} stroke="#000" strokeWidth="4" />
          ))}
        </g>
      );
    case "rorschach":
      return (
        <g>
          <path d={raios(150, 285, 460, 26, 0.4, 130)} fill={c.forma} />
          <path d="M20 450C30 396 80 390 108 366H192C220 390 270 396 280 450Z" fill="#3a3a3a" /><path d="M96 380L150 440L204 380L236 450H64Z" fill="#1c1c1c" />
          <path d="M84 214H216L212 316L176 384H124L88 316Z" fill="#efe9dc" />
          <path d="M146 232C124 226 104 236 98 254C112 262 120 256 128 270C112 280 106 296 116 308C130 304 134 292 146 296V326C132 330 126 344 136 358L150 350L164 358C174 344 168 330 154 326V296C166 292 170 304 184 308C194 296 188 280 172 270C180 256 188 262 202 254C196 236 176 226 154 232L150 262Z" fill="#000" />
          <path d="M28 214C70 196 230 196 272 214C252 236 48 236 28 214Z" fill="#e62429" /><path d="M78 206L92 146C120 132 136 146 150 142C164 146 180 132 208 146L222 206C180 214 120 214 78 206Z" fill="#8f0f14" /><path d="M80 194C120 204 180 204 220 194L223 208C180 218 120 218 77 208Z" fill="#000" />
        </g>
      );
    case "fawkes":
      return (
        <g>
          <path d={raios(150, 290, 460, 22, 0.45, 120)} fill="#8f0f14" />
          <path d="M150 170C60 170 54 260 62 340L40 450H260L238 340C246 260 240 170 150 170Z" fill="#000" />
          <path d="M150 208C98 206 88 250 92 300C96 350 124 392 150 410C176 392 204 350 208 300C212 250 202 206 150 208Z" fill="#efe9dc" />
          <path d="M22 212C80 188 220 188 278 212C240 236 60 236 22 212Z" fill="#000" stroke="#e62429" strokeWidth="4" /><path d="M92 204L104 132H196L208 204Z" fill="#000" /><path d="M94 188H206L209 206H91Z" fill="#e62429" />
          <path d="M104 262Q122 246 140 264M160 264Q178 246 196 262" fill="none" stroke="#000" strokeWidth="7" /><path d="M108 278Q124 268 138 280Q122 290 108 278ZM192 278Q176 268 162 280Q178 290 192 278Z" fill="#000" />
          <path d="M150 326C134 316 118 334 98 316C108 344 134 342 150 334C166 342 192 344 202 316C182 334 166 316 150 326ZM120 346Q150 366 180 346Q150 358 120 346ZM146 366H154L150 408Z" fill="#000" /><circle cx="110" cy="312" r="11" fill="#e62429" opacity=".55" /><circle cx="190" cy="312" r="11" fill="#e62429" opacity=".55" />
        </g>
      );
    case "coringa":
      return (
        <g>
          <path d={raios(150, 290, 460, 26, 0.45, 120)} fill={c.forma} />
          <path d="M70 290C36 220 70 140 128 158C150 128 216 140 226 186C254 210 244 260 230 296Z" fill="#000" />
          <path d="M150 190C98 192 82 240 86 292L104 358L150 416L196 358L214 292C218 240 202 192 150 190Z" fill="#efe9dc" /><path d="M150 190L128 232L112 210L96 262C92 220 120 186 150 190ZM150 190C186 192 208 214 210 256L186 214L172 236Z" fill="#000" />
          <path d="M100 256L140 274M200 256L160 274" stroke="#000" strokeWidth="8" /><circle cx="122" cy="282" r="14" fill="#000" /><circle cx="178" cy="282" r="14" fill="#000" /><circle cx="124" cy="283" r="4" fill="#fff" /><circle cx="176" cy="283" r="4" fill="#fff" />
          <path d="M150 280L142 312H158Z" fill="#c9bfa9" />
          <path d="M84 310C112 332 188 332 216 310C206 366 180 382 150 382C120 382 94 366 84 310Z" fill="#e62429" stroke="#000" strokeWidth="5" /><path d="M102 334C130 344 170 344 198 334C188 360 170 368 150 368C130 368 112 360 102 334Z" fill="#fff" /><path d="M104 348H196M126 340V364M150 342V368M174 340V364" stroke="#000" strokeWidth="3" />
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
    default:
      return <MotivoExtra nome={nome} c={c} />;
  }
}
