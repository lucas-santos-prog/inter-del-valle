import HeroCarousel from "../../carousels/HeroCarousel";

export interface ISlide {
  image: string;
  subtitle: string;
  title: string;
  titleLine2: string;
  titleLine3: string;
  description: string;
  cta: {
    label: string;
    link: string;
  };
}

const slides: ISlide[] = [
  {
    image: "/images/banners/hero-banner.png",
    subtitle: "FUTSAL × IDIOMAS",
    title: "SPEAK.",
    titleLine2: "PLAY.",
    titleLine3: "REPEAT.",
    description:
      "Onde o futebol encontra o aprendizado de idiomas. Sem medo. Sem julgamentos.",
    cta: { label: "Quero Participar", link: "/calendario#participar" },
  },
  {
    image: "/images/banners/hero-banner-2.png",
    subtitle: "RESENHAS SEMANAIS",
    title: "7 MINUTOS.",
    titleLine2: "2 GOLS.",
    titleLine3: "0 JULGAMENTOS.",
    description:
      "Partidas rápidas com equipes sorteadas. O importante é jogar e praticar.",
    cta: { label: "Saiba Mais", link: "/sobre" },
  },
  {
    image: "/images/banners/hero-banner-3.png",
    subtitle: "TIME OFICIAL 2026",
    title: "VISTA A",
    titleLine2: "CAMISA.",
    titleLine3: "INTER DEL VALLE.",
    description:
      "Represente o projeto dentro e fora de campo. Amistosos e competições oficiais.",
    cta: { label: "Conheça o Elenco", link: "/jogadores" },
  },
];

export default function HomeHeroSection() {
  return (
    <div className="">
      <HeroCarousel slides={slides} />
    </div>
  );
}
