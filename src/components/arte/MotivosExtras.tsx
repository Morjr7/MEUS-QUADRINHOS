import type { Motivo as Nome } from "@/lib/types";
import type { Cores } from "./Motivo";
import { estouro, raios } from "./tracos";

const V = "#e62429", VE = "#8f0f14", A = "#0476bc", AC = "#4db4f0", AE = "#034a77", B = "#efe9dc", BE = "#c9bfa9", K = "#000", G = "#9aa5ab", GE = "#5e6a71";
const t = { stroke: K, strokeWidth: 6, strokeLinejoin: "round" as const };

/** Segunda leva de artes de capa, em área de 300 × 450. */
export function MotivoExtra({ nome, c }: { nome: Nome; c: Cores }) {
  const fundo = <path d={raios(150, 285, 460, 24, 0.45, 100)} fill={c.forma} />;
  switch (nome) {
    case "hulk":
      return (
        <g>{fundo}
          <path d="M-20 460C0 380 50 350 98 340H202C250 350 300 380 320 460Z" fill={GE} {...t} />
          <path d="M76 218C74 170 226 170 224 218L232 290L212 366L180 404H120L88 366L68 290Z" fill={G} {...t} />
          <path d="M190 180C220 188 224 200 224 218L232 290L212 366L180 404H156L196 340L206 270Z" fill={GE} />
          <path d="M66 246C56 160 100 142 150 146C204 140 244 164 234 246L218 214L202 232L188 200L168 226L150 202L130 228L112 202L98 234L84 214Z" fill={K} />
          <path d="M82 252L138 270L142 256L150 262L158 256L162 270L218 252L212 272L164 286H136L88 272Z" fill={K} />
          <path d="M98 282L136 292L128 302C112 302 102 294 98 282ZM202 282L164 292L172 302C188 302 198 294 202 282Z" fill="#fff" {...t} strokeWidth="4" />
          <path d="M138 296L128 320L150 328L172 320L162 296M100 318L112 340M200 318L188 340" fill="none" {...t} strokeWidth="5" />
          <path d="M108 344Q150 328 192 344L182 380Q150 390 118 380Z" fill="#fff" {...t} /><path d="M112 362H188M130 340V384M150 336V386M170 340V384" stroke={K} strokeWidth="4" />
        </g>
      );
    case "pantera":
      return (
        <g>{fundo}
          <path d="M0 450C20 400 70 388 110 370H190C230 388 280 400 300 450Z" fill="#1a1a1a" {...t} />
          <path d="M84 230L72 146L118 178C138 170 162 170 182 178L228 146L216 230L226 290L200 366L166 408H134L100 366L74 290Z" fill="#161616" stroke={AC} strokeWidth="4" strokeLinejoin="round" />
          <path d="M150 174V262L134 318L150 332L166 318L150 262M90 200L136 250M210 200L164 250M82 300L124 322M218 300L176 322M108 370L138 344M192 370L162 344" fill="none" stroke={GE} strokeWidth="4" />
          <path d="M86 246C104 246 132 262 138 288C116 298 90 284 86 246ZM214 246C196 246 168 262 162 288C184 298 210 284 214 246Z" fill="#fff" />
          <path d="M136 316H164L150 332Z" fill={GE} />
          <path d="M70 392L84 430L96 396L110 436L124 400L136 442L150 404L164 442L176 400L190 436L204 396L216 430L230 392" fill="none" stroke={B} strokeWidth="8" strokeLinejoin="round" />
        </g>
      );
    case "wolverine":
      return (
        <g>{fundo}
          <path d="M0 450C20 396 70 384 110 366H190C230 384 280 396 300 450Z" fill={A} {...t} />
          <path d="M96 242L28 132L104 172C130 156 170 156 196 172L272 132L204 242L214 300L190 372L166 404H134L110 372L86 300Z" fill={B} {...t} />
          <path d="M96 242L28 132L118 196L140 252L144 282L108 300L90 286ZM204 242L272 132L182 196L160 252L156 282L192 300L210 286Z" fill={K} />
          <path d="M100 262L138 280L132 294C114 296 102 284 100 262ZM200 262L162 280L168 294C186 296 198 284 200 262Z" fill="#fff" />
          <path d="M108 318L136 308L150 322L164 308L192 318L186 364L162 398H138L114 364Z" fill={BE} {...t} strokeWidth="5" />
          <path d="M124 350Q150 336 176 350L170 366H130Z" fill="#fff" {...t} strokeWidth="4" /><path d="M126 358H174" stroke={K} strokeWidth="3" />
          <path d="M106 322L118 336M104 338L120 352M194 322L182 336M196 338L180 352" stroke={K} strokeWidth="4" />
        </g>
      );
    case "deadpool":
      return (
        <g>{fundo}
          <path d="M34 140L52 128L262 436L240 450ZM266 140L248 128L38 436L60 450Z" fill={B} {...t} strokeWidth="5" />
          <path d="M0 450C20 408 70 398 110 380H190C230 398 280 408 300 450Z" fill={VE} {...t} />
          <path d="M150 162C96 162 70 206 74 270C78 336 108 392 150 406C192 392 222 336 226 270C230 206 204 162 150 162Z" fill={V} {...t} strokeWidth="7" />
          <path d="M176 166C208 176 228 212 226 270C222 336 192 392 150 406C196 350 208 260 176 166Z" fill={VE} />
          <path d="M136 232C102 214 76 246 82 292C90 334 124 326 136 292C142 270 144 248 136 232ZM164 232C198 214 224 246 218 292C210 334 176 326 164 292C158 270 156 248 164 232Z" fill={K} />
          <path d="M94 268L130 278C126 296 102 298 94 268ZM206 268L170 278C174 296 198 298 206 268Z" fill="#fff" />
          <path d="M150 164V404" stroke={K} strokeWidth="3" /><path d="M122 350Q150 368 184 342" fill="none" stroke={VE} strokeWidth="5" />
        </g>
      );
    case "flash":
      return (
        <g><path d="M-10 170H310L300 184H-10ZM-10 250H60V262H-10ZM230 230H310V244H230ZM-10 340H50V354H-10ZM250 330H310V342H250Z" fill={c.forma} />
          <path d="M0 450C20 400 70 390 110 372H190C230 390 280 400 300 450Z" fill={V} {...t} />
          <path d="M150 160C100 160 76 200 78 264L90 330L132 400H168L210 330L222 264C224 200 200 160 150 160Z" fill={V} {...t} strokeWidth="7" />
          <path d="M180 166C212 180 224 214 222 264L210 330L168 400H152L196 320Z" fill={VE} />
          <path d="M100 322L128 306L150 318L172 306L200 322L190 354L164 394H136L110 354Z" fill={B} {...t} strokeWidth="5" /><path d="M126 352H174M138 370H162" stroke={K} strokeWidth="4" />
          <path d="M92 252L138 274L132 292C110 294 94 278 92 252ZM208 252L162 274L168 292C190 294 206 278 208 252Z" fill="#fff" {...t} strokeWidth="5" />
          <path d="M80 236L30 172L58 180L52 146L94 212L84 214ZM220 236L270 172L242 180L248 146L206 212L216 214Z" fill={B} {...t} strokeWidth="5" />
          <circle cx="150" cy="430" r="24" fill="#fff" {...t} strokeWidth="4" /><path d="M156 408L138 434H149L142 454L164 426H152Z" fill={V} />
        </g>
      );
    case "lanterna":
      return (
        <g><path d={raios(150, 270, 470, 32, 0.55, 60)} fill={c.forma} />
          <circle cx="150" cy="276" r="104" fill={c.destaque} {...t} /><circle cx="150" cy="276" r="66" fill={c.tinta} /><circle cx="150" cy="276" r="42" fill={c.destaque} /><circle cx="150" cy="276" r="20" fill="#fff" />
          <path d="M66 146H234V178H66ZM66 374H234V406H66Z" fill={c.destaque} {...t} />
          <path d="M94 210A88 88 0 0 1 206 210L196 220A74 74 0 0 0 104 220Z" fill="#fff" opacity=".6" />
        </g>
      );
    case "visao":
      return (
        <g>{fundo}
          <path d="M20 450L44 330C70 366 90 372 112 376H188C210 372 230 366 256 330L280 450Z" fill={B} {...t} /><path d="M256 330L280 450H220Z" fill={BE} />
          <path d="M150 156C98 156 78 200 80 262L94 340L132 398H168L206 340L220 262C222 200 202 156 150 156Z" fill={A} {...t} strokeWidth="7" />
          <path d="M150 206C118 206 102 230 102 262L112 332L138 382H162L188 332L198 262C198 230 182 206 150 206Z" fill={V} {...t} strokeWidth="5" />
          <path d="M172 212C192 220 198 238 198 262L188 332L162 382H152L182 300Z" fill={VE} />
          <path d="M150 190L164 210L150 232L136 210Z" fill={B} {...t} strokeWidth="4" />
          <path d="M112 262L142 270L138 284C124 286 114 278 112 262ZM188 262L158 270L162 284C176 286 186 278 188 262Z" fill="#fff" {...t} strokeWidth="4" />
          <path d="M132 344H168M150 288L144 316H156" fill="none" stroke={K} strokeWidth="5" /><path d="M96 250H80M204 250H220M104 330L92 338M196 330L208 338" stroke={K} strokeWidth="4" />
        </g>
      );
    case "alien":
      return (
        <g>
          <circle cx="172" cy="270" r="128" fill={c.destaque} /><path d="M44 270A128 128 0 0 0 300 270Z" fill="url(#hachura)" opacity=".3" />
          <path d="M-20 460C-10 400 60 398 96 372L140 330L196 372C250 392 300 410 310 460Z" fill="#0c0c0c" stroke={AC} strokeWidth="3" />
          <path d="M262 160C200 128 104 150 66 216C46 252 44 292 58 318L52 352L86 376L128 366L142 330C196 316 262 262 284 214C292 192 284 170 262 160Z" fill="#0c0c0c" stroke={AC} strokeWidth="3" strokeLinejoin="round" />
          <path d="M250 172C196 150 122 168 86 222C130 184 194 172 250 172ZM268 196C220 214 160 236 118 270C172 254 236 238 268 196Z" fill={A} />
          <path d="M62 306L132 316L126 348L92 362L60 344Z" fill={VE} /><path d="M62 306L70 326L78 308L86 330L95 311L103 332L112 313L119 332L132 316ZM62 344L70 330L78 352L86 336L94 361L102 338L112 354L118 338L126 348L92 362Z" fill="#fff" />
          <path d="M108 372L96 412M120 370L116 398" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".85" />
          <path d="M226 392C260 340 300 330 292 290M250 402C280 370 312 360 312 330" fill="none" stroke="#0c0c0c" strokeWidth="14" />
        </g>
      );
    case "palha":
      return (
        <g>{fundo}
          <path d="M36 450C50 412 90 404 120 392H180C210 404 250 412 264 450Z" fill={V} {...t} /><path d="M126 386H174V410L150 430L126 410Z" fill={B} {...t} strokeWidth="5" />
          <path d="M84 246C82 330 108 388 150 398C192 388 218 330 216 246Z" fill={B} {...t} />
          <path d="M80 244C70 300 82 316 92 288L102 268L112 290L122 262L138 288L150 260L164 288L178 262L188 290L198 268L208 288C218 316 230 300 220 244Z" fill={K} />
          <circle cx="122" cy="304" r="10" fill={K} /><circle cx="178" cy="304" r="10" fill={K} /><path d="M108 322H132" stroke={K} strokeWidth="4" />
          <path d="M100 332Q150 350 200 332C196 366 174 380 150 380C126 380 104 366 100 332Z" fill="#fff" {...t} strokeWidth="5" /><path d="M108 352H192M130 340V374M150 344V378M170 340V374" stroke={K} strokeWidth="3" />
          <path d="M8 244C60 212 240 212 292 244C240 276 60 276 8 244Z" fill={B} {...t} /><path d="M80 236C82 126 218 126 220 236C180 250 120 250 80 236Z" fill={B} {...t} />
          <path d="M80 214C120 230 180 230 220 214L221 238C180 252 120 252 79 238Z" fill={V} {...t} strokeWidth="5" /><path d="M104 180Q150 196 196 180M118 158Q150 168 182 158M30 246Q50 236 66 236M234 236Q252 236 270 246" fill="none" stroke={BE} strokeWidth="4" />
        </g>
      );
    case "ninja":
      return (
        <g>{fundo}
          <path d="M20 450C40 404 90 398 118 386H182C210 398 260 404 280 450Z" fill={A} {...t} /><path d="M112 384H188L206 420L150 442L94 420Z" fill={B} {...t} strokeWidth="5" />
          <path d="M66 236L36 206L64 200L42 160L84 174L82 124L118 156L138 108L162 152L196 116L200 160L246 140L234 184L268 186L242 216L264 236L228 250Z" fill={B} {...t} />
          <path d="M84 232C82 320 108 384 150 396C192 384 218 320 216 232Z" fill={B} {...t} />
          <path d="M74 212Q150 192 226 212L224 256Q150 238 76 256Z" fill={AE} {...t} /><path d="M100 210Q150 198 200 210L198 246Q150 234 102 246Z" fill={G} {...t} strokeWidth="5" />
          <path d="M156 222A8 8 0 1 0 150 230C136 236 128 220 138 212C152 202 170 212 168 228L176 236" fill="none" stroke={K} strokeWidth="4" />
          <path d="M104 286Q122 270 138 286Q122 304 104 286ZM196 286Q178 270 162 286Q178 304 196 286Z" fill="#fff" {...t} strokeWidth="5" /><circle cx="122" cy="286" r="7" fill={A} /><circle cx="178" cy="286" r="7" fill={A} />
          <path d="M92 312L118 316M92 326L118 326M94 340L118 336M208 312L182 316M208 326L182 326M206 340L182 336" stroke={K} strokeWidth="4" /><path d="M126 352Q154 372 178 346" fill="none" stroke={K} strokeWidth="6" />
        </g>
      );
    case "motosserra":
      return (
        <g>{fundo}
          <path d="M40 450L70 404L120 388H180L230 404L260 450Z" fill="#fff" {...t} /><path d="M140 392H160L170 450H130Z" fill={K} />
          <path d="M134 122H166V262H134Z" fill={G} {...t} />
          {[132, 156, 180, 204, 228].map((y) => <path key={y} d={`M134 ${y}l-17 7l17 9ZM166 ${y}l17 7l-17 9Z`} fill={B} {...t} strokeWidth="3" />)}
          <path d="M150 136V250" stroke={K} strokeWidth="4" strokeDasharray="10 7" />
          <path d="M84 262L112 232H188L216 262L226 326L196 344H104L74 326Z" fill={V} {...t} /><path d="M188 232L216 262L226 326L196 344H170L196 290Z" fill={VE} />
          <circle cx="112" cy="290" r="15" fill={K} /><circle cx="188" cy="290" r="15" fill={K} /><circle cx="112" cy="290" r="5" fill="#fff" /><circle cx="188" cy="290" r="5" fill="#fff" />
          <path d="M80 330L220 330L200 386L150 400L100 386Z" fill={K} /><path d="M82 330L96 354L108 330L120 358L134 330L150 360L166 330L180 358L192 330L204 354L218 330ZM100 386L110 362L122 392L136 366L150 400L164 366L178 392L190 362L200 386L150 400Z" fill="#fff" />
          <path d="M224 270L262 256V330L226 318" fill="none" stroke={K} strokeWidth="12" strokeLinejoin="round" />
        </g>
      );
    case "sonho":
      return (
        <g>
          {[[40, 180], [262, 160], [276, 300], [30, 330], [70, 240], [240, 236]].map(([x, y], i) => <path key={i} d={estouro(x, y, i % 2 ? 8 : 13, 3, 4)} fill={B} />)}
          <path d="M0 450C30 380 80 370 116 356H184C220 370 270 380 300 450Z" fill={K} stroke={A} strokeWidth="4" />
          <path d="M66 330C40 300 26 256 48 222L30 206L58 192L46 162L82 168L88 134L120 152L146 124L170 150L206 130L214 166L250 160L240 194L270 212L250 230C272 262 258 306 234 332Z" fill={K} stroke={A} strokeWidth="4" strokeLinejoin="round" />
          <path d="M98 232L130 210L160 222L196 208L206 260L200 326L166 386H134L100 326L92 262Z" fill="#fff" /><path d="M196 208L206 260L200 326L166 386H150L182 320Z" fill={BE} />
          <path d="M92 240L130 204L116 246L150 206L144 236L184 204L208 244L206 190H94Z" fill={K} />
          <path d="M102 268C116 252 134 258 140 276C132 296 110 294 102 268ZM198 268C184 252 166 258 160 276C168 296 190 294 198 268Z" fill={K} /><path d={estouro(121, 276, 7, 2, 4)} fill={AC} /><path d={estouro(179, 276, 7, 2, 4)} fill={AC} />
          <path d="M150 286L143 320H157M130 350H170" fill="none" stroke={K} strokeWidth="5" /><circle cx="150" cy="424" r="13" fill={V} stroke={B} strokeWidth="4" />
        </g>
      );
    case "caderno":
      return (
        <g>{fundo}
          <g transform="rotate(-9 150 290)"><path d="M62 158H232V424H62Z" fill={B} {...t} /><path d="M52 150H222V416H52Z" fill="#0b0b0b" {...t} stroke={GE} strokeWidth="3" /><path d="M52 150H76V416H52Z" fill="#242424" />
            <path d="M96 184H200M96 202H176" stroke={B} strokeWidth="7" /><path d="M96 386H150" stroke={GE} strokeWidth="5" /></g>
          <path d="M160 262C122 240 84 270 90 322C94 368 128 400 160 386C192 400 226 368 230 322C236 270 198 240 160 262Z" fill={V} {...t} /><path d="M192 252C222 258 232 288 230 322C226 368 192 400 160 386C204 374 222 300 192 252Z" fill={VE} />
          <path d="M160 264C158 240 166 226 182 216" fill="none" stroke={K} strokeWidth="8" strokeLinecap="round" /><path d="M168 236C184 212 210 214 222 222C212 242 188 250 168 236Z" fill={B} {...t} strokeWidth="4" /><path d="M108 296C110 282 118 276 130 276" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    case "capsula":
      return (
        <g><path d={raios(150, 285, 470, 34, 0.55, 110)} fill={c.forma} /><path d={estouro(150, 285, 150, 108, 18)} fill={c.destaque} {...t} />
          <g transform="rotate(-38 150 285)"><path d="M100 236H150V334H100A49 49 0 0 1 100 236Z" fill={V} {...t} /><path d="M150 236H200A49 49 0 0 1 200 334H150Z" fill={A} {...t} /><path d="M78 262Q86 248 104 248H196" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".8" /></g>
          <path d="M40 420H120M20 436H90M190 420H270" stroke={c.tinta} strokeWidth="7" />
        </g>
      );
    case "tridente":
      return (
        <g><circle cx="150" cy="250" r="110" fill={c.destaque} />
          <path d="M150 118L174 164H162V260H200V196H188L210 150L232 196H222V282H162V440H138V282H78V196H68L90 150L112 196H100V260H138V164H126Z" fill={V} {...t} />
          <path d="M150 118L174 164H162V440H150ZM210 150L232 196H222V282H212V196Z" fill={VE} />
          <path d="M-10 360Q20 330 50 360T110 360T170 360T230 360T310 360V460H-10Z" fill={c.forma} {...t} /><path d="M-10 400Q20 370 50 400T110 400T170 400T230 400T310 400V460H-10Z" fill={c.tinta} />
        </g>
      );
    case "capitao":
      return (
        <g>{fundo}
          <path d="M0 450C20 400 70 390 110 372H190C230 390 280 400 300 450Z" fill={A} {...t} /><path d="M150 402L160 424H184L165 438L172 460H128L135 438L116 424H140Z" fill="#fff" />
          <path d="M150 160C100 160 76 200 78 264L90 330L132 400H168L210 330L222 264C224 200 200 160 150 160Z" fill={A} {...t} strokeWidth="7" /><path d="M180 166C212 180 224 214 222 264L210 330L168 400H152L196 320Z" fill={AE} />
          <path d="M100 326L128 308L150 320L172 308L200 326L190 354L164 394H136L110 354Z" fill={B} {...t} strokeWidth="5" /><path d="M126 354H174M138 372H162" stroke={K} strokeWidth="4" />
          <path d="M94 262C108 252 130 258 138 278C126 294 100 292 94 262ZM206 262C192 252 170 258 162 278C174 294 200 292 206 262Z" fill={B} {...t} strokeWidth="5" /><circle cx="120" cy="275" r="6" fill={K} /><circle cx="180" cy="275" r="6" fill={K} />
          <path d="M150 178L176 242H160L156 230H144L140 242H124ZM150 200L146 216H154Z" fill="#fff" fillRule="evenodd" />
          <path d="M84 236L58 200L62 176L94 214ZM216 236L242 200L238 176L206 214Z" fill="#fff" {...t} strokeWidth="5" />
        </g>
      );
    case "warlock":
      return (
        <g><circle cx="150" cy="262" r="132" fill={A} {...t} /><path d={raios(150, 262, 128, 22, 0.35, 90)} fill={AC} />
          <path d="M10 450C-10 340 50 330 92 372H208C250 330 310 340 290 450Z" fill={V} {...t} /><path d="M104 380L150 440L196 380Z" fill={VE} />
          <path d="M80 268C62 190 92 146 150 144C214 142 242 196 220 270L228 330L196 300H102L70 330Z" fill={B} {...t} />
          <path d="M100 236L150 216L200 236L204 280L190 340L164 392H136L110 340L96 280Z" fill={BE} {...t} /><path d="M100 250C96 216 124 192 148 190L140 222L160 192C190 196 206 222 200 250L176 220L150 226L122 222Z" fill={B} {...t} strokeWidth="4" />
          <path d="M150 214L164 230L150 248L136 230Z" fill={V} {...t} strokeWidth="4" />
          <path d="M108 272L142 284L138 296C122 298 110 288 108 272ZM192 272L158 284L162 296C178 298 190 288 192 272Z" fill="#fff" {...t} strokeWidth="4" /><path d="M150 296L144 326H156M130 354H170" fill="none" stroke={K} strokeWidth="5" />
        </g>
      );
    case "diabo":
      return (
        <g>{fundo}
          <path d="M-10 460C10 390 60 376 104 362H196C240 376 290 390 310 460Z" fill={VE} {...t} />
          <path d="M150 160C104 160 82 196 82 250L70 300L92 372L128 410H172L208 372L230 300L218 250C218 196 196 160 150 160Z" fill={V} {...t} strokeWidth="7" /><path d="M186 170C210 184 218 214 218 250L230 300L208 372L172 410H156L200 330Z" fill={VE} />
          <circle cx="112" cy="196" r="27" fill={V} {...t} /><circle cx="188" cy="196" r="27" fill={VE} {...t} /><circle cx="112" cy="196" r="14" fill={BE} /><circle cx="188" cy="196" r="14" fill={BE} />
          <path d="M140 160C136 120 164 120 160 160L158 178H142Z" fill={K} />
          <path d="M90 246L142 262V276L98 268ZM210 246L158 262V276L202 268Z" fill={K} /><circle cx="122" cy="282" r="7" fill="#fff" /><circle cx="178" cy="282" r="7" fill="#fff" />
          <path d="M144 276L136 318H164L156 276M110 348Q150 330 190 348" fill="none" stroke={K} strokeWidth="6" /><path d="M136 372H164L158 424L150 436L142 424Z" fill={K} /><path d="M96 316L112 332M204 316L188 332" stroke={K} strokeWidth="5" />
        </g>
      );
    case "surfista":
      return (
        <g>{[[50, 170], [250, 150], [36, 300], [270, 260]].map(([x, y], i) => <path key={i} d={estouro(x, y, 11, 3, 4)} fill={B} />)}
          <circle cx="232" cy="380" r="110" fill={c.forma} {...t} />
          <path d="M-10 430C60 340 200 270 310 250C270 330 110 430 -10 430Z" fill={B} {...t} /><path d="M-10 430C80 400 210 340 310 250C270 330 110 430 -10 430Z" fill={G} />
          <path d="M150 152C132 152 126 170 130 188L138 202L112 212L70 254L82 266L122 238L128 270L104 318L112 372L130 366L126 324L152 288L188 306L206 348L222 336L204 288L172 260L174 228L214 232L254 208L248 196L212 212L166 200L172 186C176 168 168 152 150 152Z" fill="#fff" {...t} />
          <path d="M156 154C172 158 176 172 172 186L166 200L212 212L174 220L172 260L204 288L222 336L206 348L196 304L156 274L160 210Z" fill={G} />
        </g>
      );
    case "coruja":
      return (
        <g><circle cx="150" cy="280" r="140" fill={c.forma} />
          <path d="M60 170L104 190H196L240 170L226 250C240 320 210 392 150 420C90 392 60 320 74 250Z" fill={B} {...t} strokeWidth="7" /><path d="M196 190L240 170L226 250C240 320 210 392 150 420C200 360 214 270 196 190Z" fill={BE} />
          <circle cx="112" cy="258" r="36" fill={K} /><circle cx="188" cy="258" r="36" fill={K} /><circle cx="112" cy="258" r="20" fill={V} /><circle cx="188" cy="258" r="20" fill={V} /><circle cx="112" cy="258" r="8" fill={K} /><circle cx="188" cy="258" r="8" fill={K} />
          <path d="M150 270L168 296L150 336L132 296Z" fill={K} /><path d="M104 330L118 344L132 330M168 330L182 344L196 330M122 360L136 374L150 360L164 374L178 360" fill="none" stroke={K} strokeWidth="6" />
        </g>
      );
    case "esferas":
      return (
        <g>{fundo}
          {([[150, 285, 78, 4], [66, 190, 34, 1], [234, 190, 34, 2], [60, 384, 34, 3], [240, 384, 34, 5]] as const).map(([x, y, r, n]) => (
            <g key={n}><circle cx={x} cy={y} r={r} fill={B} {...t} /><path d={`M${x + r * 0.7} ${y - r * 0.6}A${r * 0.92} ${r * 0.92} 0 0 1 ${x - r * 0.3} ${y + r * 0.87}A${r} ${r} 0 0 0 ${x + r * 0.7} ${y - r * 0.6}Z`} fill={BE} />
              {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 4, d = n === 1 ? 0 : r * 0.4; return <path key={i} d={estouro(Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), Math.round(r * 0.3), Math.round(r * 0.11), 5)} fill={V} />; })}
            </g>))}
        </g>
      );
    case "luto":
      return (
        <g>{fundo}
          <path d="M66 190H234L276 250L150 410L24 250Z" fill={V} {...t} strokeWidth="9" /><path d="M82 210H218L250 252L150 380L50 252Z" fill={K} />
          <path d="M194 222H126C98 226 96 262 126 268L160 274C176 280 170 296 154 296H118L150 336C188 326 210 280 170 262L134 252C126 248 130 240 138 240H194Z" fill={V} />
          <path d="M60 252Q66 300 62 330Q56 342 50 330Q48 300 52 262ZM240 264Q246 330 242 372Q234 386 228 372Q226 320 230 280ZM150 404Q158 430 154 446Q148 454 144 444Q142 424 146 408Z" fill={V} {...t} strokeWidth="4" />
          <path d="M140 150L166 206L148 236L176 280L154 330L166 400" fill="none" stroke={B} strokeWidth="7" strokeLinejoin="round" />
        </g>
      );
    case "elektra":
      return (
        <g>{fundo}
          <path d="M78 262C64 180 100 146 150 146C202 146 236 182 222 262L244 400L200 372H100L54 408Z" fill={K} {...t} />
          <path d="M98 238C98 186 202 186 202 238L196 304L164 366H136L104 304Z" fill={B} {...t} /><path d="M176 196C200 204 202 224 202 238L196 304L164 366H152L180 290Z" fill={BE} />
          <path d="M76 214Q150 186 224 214L222 240Q150 212 78 240Z" fill={V} {...t} /><path d="M222 220L290 200L262 232L296 258L220 240Z" fill={V} {...t} strokeWidth="5" />
          <path d="M110 254L140 264L136 276Q116 276 110 254ZM190 254L160 264L164 276Q184 276 190 254Z" fill={K} /><path d="M134 326Q150 316 166 326Q150 342 134 326Z" fill={V} />
          <path d="M128 362H172L182 392L240 408L252 450H48L60 408L118 392Z" fill={B} {...t} /><path d="M66 450L104 412L150 436L196 412L234 450Z" fill={V} {...t} />
          <g fill={G} {...t} strokeWidth="4"><path d="M30 430L22 220L32 190L42 220L44 430ZM10 330V286L18 280V340H54V280L62 286V348H12Z" /></g>
        </g>
      );
    case "carta":
      return (
        <g>{fundo}
          <g transform="rotate(-14 150 300)"><rect x="46" y="176" width="150" height="232" rx="8" fill={AE} {...t} /></g>
          <g transform="rotate(8 150 300)"><rect x="82" y="170" width="152" height="236" rx="8" fill={V} {...t} /><rect x="96" y="184" width="124" height="208" fill="none" stroke={B} strokeWidth="4" />
            <circle cx="158" cy="288" r="50" fill={B} {...t} strokeWidth="4" /><path d={estouro(158, 288, 48, 19, 5)} fill={V} /><circle cx="158" cy="288" r="11" fill={B} />
            {[[158, 210], [158, 366]].map(([x, y]) => <path key={y} d={estouro(x, y, 16, 6, 4)} fill={B} />)}</g>
          {[[40, 190], [264, 200], [30, 390], [268, 420]].map(([x, y]) => <path key={x} d={estouro(x, y, 15, 4, 4)} fill={V} />)}
        </g>
      );
    case "pegaso":
      return (
        <g>{[[36, 190, 9], [262, 180, 12], [276, 330, 8], [26, 330, 11]].map(([x, y, q]) => <path key={x} d={estouro(x, y, q, 3, 4)} fill={B} />)}
          <path d="M36 190L110 160L262 180L276 330M26 330L36 190" fill="none" stroke={A} strokeWidth="3" />
          <path d="M108 262C40 250 6 300 2 366C22 344 40 340 50 344C36 362 34 382 38 398C54 376 74 368 88 372C80 392 82 408 90 424L132 372ZM192 262C260 250 294 300 298 366C278 344 260 340 250 344C264 362 266 382 262 398C246 376 226 368 212 372C220 392 218 408 210 424L168 372Z" fill={B} {...t} />
          <path d="M112 200L100 172L130 188L150 172L176 190C214 216 218 262 206 300L220 356L196 390L160 380L146 330L118 318L104 262Z" fill="#fff" {...t} />
          <path d="M150 172C196 172 240 212 238 300C232 288 224 284 216 288C222 314 220 336 212 352C208 330 202 320 194 320C200 270 190 220 150 172Z" fill={A} {...t} strokeWidth="5" />
          <path d="M134 236L160 246L156 256L138 252Z" fill={K} /><path d="M196 372L186 364M112 222L124 210" stroke={K} strokeWidth="5" /><path d="M112 268L152 286L146 330L118 318Z" fill={BE} />
        </g>
      );
    case "tita":
      return (
        <g><path d={raios(150, 230, 470, 26, 0.45, 90)} fill={c.forma} />
          <path d="M84 230C80 150 220 150 216 230L210 300L180 372H120L90 300Z" fill="#ff8a80" {...t} /><path d="M184 176C214 190 218 214 216 230L210 300L180 372H160L192 290Z" fill={VE} />
          <path d="M112 186L136 226M188 186L164 226M98 280L124 300M202 280L176 300M150 176V212" stroke={VE} strokeWidth="6" />
          <path d="M102 232L138 244L134 264Q108 262 102 232ZM198 232L162 244L166 264Q192 262 198 232Z" fill={K} /><circle cx="124" cy="250" r="5" fill="#fff" /><circle cx="176" cy="250" r="5" fill="#fff" /><path d="M142 288L150 268L158 288Z" fill={K} />
          <path d="M102 304H198L188 348H112Z" fill="#fff" {...t} strokeWidth="5" /><path d="M106 326H194M120 304V348M138 304V348M156 304V348M174 304V348" stroke={K} strokeWidth="4" />
          <path d="M-10 364H22V384H54V364H92V384H124V364H176V384H208V364H246V384H278V364H310V460H-10Z" fill={B} {...t} /><path d="M-10 412H310M40 384V412M110 384V412M190 384V412M260 384V412M10 412V450M80 412V450M150 412V450M220 412V450" stroke={BE} strokeWidth="4" />
          <path d="M34 364C34 346 44 340 54 344V338H88V350C98 352 100 358 98 364ZM266 364C266 346 256 340 246 344V338H212V350C202 352 200 358 202 364Z" fill="#ff8a80" {...t} strokeWidth="5" />
        </g>
      );
    case "espiao":
      return (
        <g>{fundo}
          <path d="M20 450C30 400 80 392 118 376H182C220 392 270 400 280 450Z" fill={AE} {...t} /><path d="M112 384L150 450L188 384Z" fill="#fff" {...t} strokeWidth="5" /><path d="M142 402H158L166 450H134Z" fill={V} />
          <path d="M92 230L100 324L136 382H164L200 324L208 230Z" fill={B} {...t} /><path d="M186 230H208L200 324L164 382H150L184 306Z" fill={BE} />
          <path d="M90 250L82 214H218L210 250L200 236H100Z" fill={K} /><path d="M30 222C70 200 230 200 270 222C240 244 60 244 30 222Z" fill={A} {...t} /><path d="M84 214L98 152C124 138 138 152 150 150C164 152 178 138 202 152L216 214C176 224 124 224 84 214Z" fill={A} {...t} /><path d="M88 196Q150 210 212 196L216 215Q150 226 84 215Z" fill={V} />
          <path d="M98 258H142L136 288H106ZM158 258H202L194 288H164ZM142 264H158" fill={K} stroke={K} strokeWidth="5" /><path d="M108 264L120 264L112 282ZM168 264H180L172 282Z" fill="#fff" />
          <path d="M126 340Q152 356 176 334" fill="none" stroke={K} strokeWidth="6" />
        </g>
      );
    default:
      return null;
  }
}
