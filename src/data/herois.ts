import { buscarPorSlug, normalizar, produtos } from "@/lib/catalogo";
import type { Motivo, Produto, Tinta } from "@/lib/types";

export interface Heroi {
  slug: string;
  nome: string;
  universo: "Marvel" | "DC";
  frase: string;
  criadores: string;
  estreia: string;
  ano: number;
  bio: string[];
  arte: { motivo: Motivo; tinta: Tinta };
  /** Ordem sugerida de leitura; slugs que não existirem no catálogo são ignorados. */
  comece: string[];
  /** Id do personagem na taxonomia, quando houver. */
  personagem?: string;
  /** Nomes procurados no título e na descrição; assim, produtos novos entram sozinhos. */
  termos: string[];
}

export const herois: Heroi[] = [
  { slug: "homem-aranha", nome: "Homem-Aranha", universo: "Marvel", frase: "Contas atrasadas, piadas em dia", criadores: "Stan Lee e Steve Ditko", estreia: "Amazing Fantasy nº 15", ano: 1962, arte: { motivo: "aranha", tinta: "azul" }, personagem: "homem-aranha", termos: ["homem aranha", "peter parker"],
    comece: ["homem-aranha-azul", "homem-aranha-a-ultima-cacada-de-kraven"],
    bio: ["Peter Parker é um estudante picado por uma aranha radioativa. Depois de perder o tio Ben, ele aprende que grandes poderes trazem grandes responsabilidades.", "O que o separa de outros heróis é o cotidiano: aluguel, trabalho, amores e culpa pesam tanto quanto os vilões."] },
  { slug: "batman", nome: "Batman", universo: "DC", frase: "Gotham tem medo do escuro. Ele, não", criadores: "Bob Kane e Bill Finger", estreia: "Detective Comics nº 27", ano: 1939, arte: { motivo: "morcego", tinta: "vermelho" }, personagem: "batman", termos: ["batman", "bruce wayne"],
    comece: ["batman-ano-um", "batman-o-longo-dia-das-bruxas", "batman-o-cavaleiro-das-trevas"],
    bio: ["Bruce Wayne viu os pais serem assassinados quando criança e dedicou a vida a combater o crime em Gotham City.", "Sem superpoderes, ele conta com treinamento, investigação e uma teimosia que costuma cobrar caro de quem está por perto."] },
  { slug: "superman", nome: "Superman", universo: "DC", frase: "O primeiro de todos", criadores: "Jerry Siegel e Joe Shuster", estreia: "Action Comics nº 1", ano: 1938, arte: { motivo: "superman", tinta: "vermelho" }, personagem: "superman", termos: ["superman"],
    comece: ["grandes-astros-superman", "superman-entre-a-foice-e-o-martelo", "o-reino-do-amanha"],
    bio: ["Enviado à Terra pouco antes da destruição de Krypton, Kal-El foi criado no Kansas como Clark Kent.", "Sua estreia, em 1938, ajudou a definir o que chamamos de super-herói. As melhores histórias perguntam menos o que ele consegue fazer e mais o que ele escolhe fazer."] },
  { slug: "mulher-maravilha", nome: "Mulher-Maravilha", universo: "DC", frase: "Embaixadora da paz, pronta para a guerra", criadores: "William Moulton Marston e H. G. Peter", estreia: "All Star Comics nº 8", ano: 1941, arte: { motivo: "amazona", tinta: "azul" }, personagem: "mulher-maravilha", termos: ["mulher maravilha", "diana"],
    comece: ["mulher-maravilha-deuses-e-mortais", "lja-torre-de-babel"],
    bio: ["Diana é princesa das amazonas e deixa a ilha de Themyscira para defender a paz no mundo dos homens.", "Suas histórias misturam mitologia grega e super-heróis. O laço que ela carrega obriga qualquer um a dizer a verdade."] },
  { slug: "homem-de-ferro", nome: "Homem de Ferro", universo: "Marvel", frase: "Gênio com armadura e culpa no cartório", criadores: "Stan Lee, Larry Lieber, Don Heck e Jack Kirby", estreia: "Tales of Suspense nº 39", ano: 1963, arte: { motivo: "ferro", tinta: "azul" }, personagem: "homem-de-ferro", termos: ["homem de ferro", "tony stark"],
    comece: ["homem-de-ferro-extremis", "homem-de-ferro-o-demonio-na-garrafa", "guerra-civil"],
    bio: ["Tony Stark, fabricante de armas, constrói uma armadura para escapar do cativeiro e sobreviver a um ferimento no peito.", "Desde então ele tenta usar a própria inteligência para consertar o mundo, nem sempre perguntando se o mundo concorda."] },
  { slug: "capitao-america", nome: "Capitão América", universo: "Marvel", frase: "Um escudo e princípios que não dobram", criadores: "Joe Simon e Jack Kirby", estreia: "Captain America Comics nº 1", ano: 1941, arte: { motivo: "capitao", tinta: "vermelho" }, personagem: "capitao-america", termos: ["capitao america", "steve rogers"],
    comece: ["capitao-america-o-soldado-invernal", "guerra-civil"],
    bio: ["Franzino demais para o exército, Steve Rogers recebe o soro do supersoldado e se torna símbolo da luta contra o nazismo.", "Congelado e despertado décadas depois, ele vira um homem fora do seu tempo e uma das vozes de liderança dos Vingadores."] },
  { slug: "hulk", nome: "Hulk", universo: "Marvel", frase: "Quanto mais raiva, mais força", criadores: "Stan Lee e Jack Kirby", estreia: "The Incredible Hulk nº 1", ano: 1962, arte: { motivo: "hulk", tinta: "noite" }, personagem: "hulk", termos: ["hulk", "bruce banner"],
    comece: ["hulk-cinza", "planeta-hulk"],
    bio: ["O cientista Bruce Banner é atingido por radiação gama e passa a se transformar em uma criatura de força descomunal.", "Ele começou cinza e ficou verde na segunda edição. Monstro ou herói, o Hulk quase sempre só queria ficar em paz."] },
  { slug: "thor", nome: "Thor", universo: "Marvel", frase: "Trovão, martelo e muito orgulho", criadores: "Stan Lee, Larry Lieber e Jack Kirby", estreia: "Journey into Mystery nº 83", ano: 1962, arte: { motivo: "martelo", tinta: "noite" }, personagem: "thor", termos: ["thor"],
    comece: ["thor-o-carniceiro-dos-deuses", "os-supremos", "desafio-infinito"],
    bio: ["Inspirado na mitologia nórdica, Thor é o deus do trovão e filho de Odin, dividido entre Asgard e a Terra.", "O martelo Mjolnir só pode ser erguido por quem é digno. Boa parte das histórias trata justamente dessa dúvida."] },
  { slug: "pantera-negra", nome: "Pantera Negra", universo: "Marvel", frase: "Rei antes de ser herói", criadores: "Stan Lee e Jack Kirby", estreia: "Fantastic Four nº 52", ano: 1966, arte: { motivo: "pantera", tinta: "duo" }, personagem: "pantera-negra", termos: ["pantera negra", "t challa", "wakanda"],
    comece: ["pantera-negra-uma-nacao-sob-nossos-pes"],
    bio: ["T'Challa governa Wakanda, nação africana de tecnologia avançada e única fonte do metal vibranium.", "Foi o primeiro super-herói negro das grandes editoras americanas. O conflito dele é duplo: proteger o mundo e responder ao próprio povo."] },
  { slug: "demolidor", nome: "Demolidor", universo: "Marvel", frase: "Advogado de dia, sem medo à noite", criadores: "Stan Lee e Bill Everett", estreia: "Daredevil nº 1", ano: 1964, arte: { motivo: "demolidor", tinta: "preto" }, termos: ["demolidor", "matt murdock"],
    comece: ["demolidor-a-queda-de-murdock"],
    bio: ["Um acidente na infância deixou Matt Murdock cego e ampliou seus outros sentidos.", "Em Hell's Kitchen, ele defende clientes no tribunal e enfrenta criminosos nos telhados. O Rei do Crime é seu adversário mais persistente."] },
  { slug: "x-men", nome: "X-Men", universo: "Marvel", frase: "Protegem um mundo que os teme", criadores: "Stan Lee e Jack Kirby", estreia: "The X-Men nº 1", ano: 1963, arte: { motivo: "garras", tinta: "noite" }, personagem: "x-men", termos: ["x men"],
    comece: ["x-men-a-saga-da-fenix-negra", "x-men-dias-de-um-futuro-esquecido"],
    bio: ["Os mutantes nascem com poderes e com a desconfiança de todos. O professor Charles Xavier reúne jovens assim em uma escola e em uma equipe.", "Ciclope, Jean Grey, Tempestade e Wolverine passaram por formações diferentes. O tema continua o mesmo: preconceito e pertencimento."] },
  { slug: "wolverine", nome: "Wolverine", universo: "Marvel", frase: "O melhor no que faz, e nem sempre gosta", criadores: "Roy Thomas, Len Wein e John Romita Sr.", estreia: "The Incredible Hulk nº 180 e 181", ano: 1974, arte: { motivo: "wolverine", tinta: "vermelho" }, personagem: "wolverine", termos: ["wolverine", "logan"],
    comece: ["eu-wolverine", "wolverine-arma-x", "wolverine-o-velho-logan"],
    bio: ["Logan é um mutante com sentidos aguçados, fator de cura e garras. Um experimento militar revestiu seu esqueleto com adamantium e bagunçou sua memória.", "Entrou para os X-Men em 1975 e virou o membro mais popular da equipe. Suas melhores histórias mostram a briga entre o animal e o homem."] },
  { slug: "flash", nome: "Flash", universo: "DC", frase: "Chega antes do problema", criadores: "Robert Kanigher e Carmine Infantino (Barry Allen)", estreia: "Showcase nº 4", ano: 1956, arte: { motivo: "flash", tinta: "azul" }, personagem: "flash", termos: ["flash", "barry allen"],
    comece: ["flash-ponto-de-ignicao"],
    bio: ["O perito criminal Barry Allen ganha supervelocidade depois de ser atingido por um raio em seu laboratório.", "Ele herdou o nome de Jay Garrick, o Flash de 1940. A estreia de Barry costuma marcar o início da Era de Prata dos quadrinhos."] },
  { slug: "coringa", nome: "Coringa", universo: "DC", frase: "A piada nunca é engraçada", criadores: "Bob Kane, Bill Finger e Jerry Robinson", estreia: "Batman nº 1", ano: 1940, arte: { motivo: "coringa", tinta: "vermelho" }, termos: ["coringa"],
    comece: ["batman-a-piada-mortal", "batman-o-cavaleiro-das-trevas"],
    bio: ["Principal inimigo do Batman, o Coringa não tem uma origem definitiva. As versões se contradizem, e isso faz parte do personagem.", "Enquanto o Batman procura ordem, ele aposta que tudo é uma piada sem sentido. É dessa oposição que saem as histórias mais lembradas da dupla."] },
  { slug: "deadpool", nome: "Deadpool", universo: "Marvel", frase: "Ele sabe que está em um gibi", criadores: "Fabian Nicieza e Rob Liefeld", estreia: "The New Mutants nº 98", ano: 1991, arte: { motivo: "deadpool", tinta: "azul" }, personagem: "deadpool", termos: ["deadpool", "wade wilson"],
    comece: ["deadpool-mata-o-universo-marvel"],
    bio: ["Wade Wilson é um mercenário com fator de cura, rosto marcado por cicatrizes e nenhuma vontade de ficar calado.", "Surgiu como vilão e virou comédia. Sua marca é conversar com o leitor e zombar das regras da própria história."] },
  { slug: "lanterna-verde", nome: "Lanterna Verde", universo: "DC", frase: "Força de vontade em forma de anel", criadores: "John Broome e Gil Kane (Hal Jordan)", estreia: "Showcase nº 22", ano: 1959, arte: { motivo: "lanterna", tinta: "noite" }, personagem: "lanterna-verde", termos: ["lanterna verde", "hal jordan"],
    comece: ["lanterna-verde-renascimento", "lja-torre-de-babel"],
    bio: ["O piloto de testes Hal Jordan recebe de um alienígena o anel que cria qualquer coisa que a vontade dele sustentar.", "Ele passa a integrar a Tropa dos Lanternas Verdes, uma polícia espacial com membros de todos os cantos do universo."] },
  { slug: "thanos", nome: "Thanos", universo: "Marvel", frase: "Seis joias e nenhuma piedade", criadores: "Jim Starlin", estreia: "Iron Man nº 55", ano: 1973, arte: { motivo: "joias", tinta: "azul" }, termos: ["thanos", "joias do infinito"],
    comece: ["desafio-infinito"],
    bio: ["Nascido em Titã, uma lua de Saturno, Thanos é obcecado pela Morte, que na Marvel é uma entidade em pessoa.", "Para impressioná-la, ele reúne as Joias do Infinito e apaga metade da vida do universo com um estalar de dedos."] },
  { slug: "rorschach", nome: "Rorschach", universo: "DC", frase: "Sem meio-termo, nem no fim", criadores: "Alan Moore e Dave Gibbons", estreia: "Watchmen nº 1", ano: 1986, arte: { motivo: "rorschach", tinta: "preto" }, termos: ["rorschach", "watchmen"],
    comece: ["watchmen"],
    bio: ["Walter Kovacs usa uma máscara de manchas que se movem, como as do teste psicológico que lhe dá nome.", "É a investigação dele que abre Watchmen. O personagem foi escrito como crítica ao vigilante que enxerga o mundo só em preto e branco."] },
];

export const buscarHeroi = (slug: string) => herois.find((h) => h.slug === slug);

export const leiturasIniciais = (h: Heroi): Produto[] => h.comece.flatMap((s) => buscarPorSlug(s) ?? []);

/** Leituras iniciais primeiro; depois, tudo do catálogo que cita o personagem, do mais vendido ao menos. */
export function hqsDoHeroi(h: Heroi): Produto[] {
  const inicio = leiturasIniciais(h);
  const cita = (p: Produto) => {
    const texto = ` ${normalizar(`${p.nome} ${p.descricao}`)} `;
    return (h.personagem !== undefined && p.personagens.includes(h.personagem)) || h.termos.some((t) => texto.includes(` ${t} `));
  };
  return [...inicio, ...produtos.filter((p) => !inicio.includes(p) && cita(p)).sort((a, b) => b.vendas - a.vendas)];
}
