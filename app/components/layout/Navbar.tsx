"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <Container>
        <div className="navbar">
          <a href="/" className="navbar-brand">
            <Image
              src="/images/brand/logo.svg"
              alt="pleso"
              width={28}
              height={28}
            />
            <span>pleso</span>
          </a>

          <nav className="navbar-nav">
            <a href="#specjalisci">Specjaliści</a>
            <a href="#jak-to-dziala">Jak to działa</a>
            <a href="#kontakt">Kontakt</a>
          </nav>

          <div className="navbar-actions">
            <Button>Znajdź terapeutę</Button>
          </div>
        </div>
      </Container>
    </header>
  );
}