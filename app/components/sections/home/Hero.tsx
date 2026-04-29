import Image from "next/image";
import Button from "@/app/components/ui/Button";
import Container from "@/app/components/ui/Container";
import "@/app/styles/home/hero.css";

type Props = {
  dict: any;
};

export default function Hero({ dict }: Props) {
  return (
    <section className="hero section-padding page-first-section">
      <Container>
        <div className="hero-centered">
          <span className="hero-badge">
            Psycholog i psychoterapeuta online
          </span>

          <h1>
            Znajdź psychoterapeutę online,
            <br />
            przy którym poczujesz się dobrze
          </h1>

          <p>
            Wsparcie psychologiczne bez wychodzenia z domu.
            Wybierz specjalistę dopasowanego do Twoich potrzeb
            i rozpocznij terapię online w bezpiecznej przestrzeni.
          </p>

          <div className="hero-actions">
            <Button>Znajdź psychoterapeutę</Button>
            <Button variant="secondary">
              Zobacz specjalistów
            </Button>
          </div>

          <div className="hero-visual">
            <Image
              src="/images/home/hero-image.webp"
              alt="pleso hero"
              width={620}
              height={620}
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}