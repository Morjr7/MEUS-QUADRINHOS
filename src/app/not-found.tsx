import Link from "next/link";
import { Vazio } from "@/components/ui/basicos";
export default function NaoEncontrada() { return <Vazio nivel="h1" titulo="Esta página foi arrancada" texto="O endereço não existe ou mudou de lugar. O resto da edição continua inteiro."><Link href="/catalogo" className="btn">Ir ao catálogo</Link><Link href="/" className="btn-linha">Página inicial</Link></Vazio>; }
