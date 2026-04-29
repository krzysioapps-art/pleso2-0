import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

export default function CTA() {
  return (
    <section className="cta section-padding section-accent">
      <Container>
        <div className="card cta-box">
          <h2 className="section-title">
            Ready to build something great?
          </h2>

          <p className="section-lead">
            Start your project with a clean system and scalable foundation.
          </p>

          <div className="cta-actions">
            <Button>Get Started</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}