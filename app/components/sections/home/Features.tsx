import Container from "@/app/components/ui/Container";

export default function Features() {
  return (
    <section className="features section-padding section-white">
      <Container>
        <div className="section-head">
          <h2 className="section-title">Why Pleso?</h2>
          <p className="section-lead">
            Everything you need to build and grow modern digital products.
          </p>
        </div>

        <div className="grid-3">
          <div className="card card-padding">
            <h3 className="card-title">Fast Launch</h3>
            <p>Start quickly with scalable architecture and clean code.</p>
          </div>

          <div className="card card-padding card-primary">
            <h3 className="card-title">Growth Ready</h3>
            <p>Prepared for users, scaling, SEO and future features.</p>
          </div>

          <div className="card card-padding card-secondary">
            <h3 className="card-title">Premium UX</h3>
            <p>Designed with spacing, clarity and conversion in mind.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}