import Container from "@/app/components/ui/Container";

export default function Steps() {
    return (
        <section className="steps section-padding section-gray">
            <Container>
                <div className="section-head">
                    <h2 className="section-title">How it works</h2>
                    <p className="section-lead">
                        A simple process that turns ideas into scalable digital products.
                    </p>
                </div>

                <div className="grid-3">
                    <div className="card card-padding">
                        <div className="card-step">01</div>
                        <h3 className="card-title">Plan</h3>
                        <p>Define goals, structure and priorities.</p>
                    </div>

                    <div className="card card-padding">
                        <div className="card-step">02</div>
                        <h3 className="card-title">Build</h3>
                        <p>Create beautiful interfaces with modern tools.</p>
                    </div>

                    <div className="card card-padding">
                        <div className="card-step">03</div>
                        <h3 className="card-title">Grow</h3>
                        <p>Launch, optimize and scale with confidence.</p>
                    </div>
                </div>
            </Container>
        </section>
    );
}