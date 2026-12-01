import { Link } from "react-router-dom";

function CTASection() {
    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-panel">
                    <div className="cta-decoration cta-decoration-one">✳</div>
                    <div className="cta-decoration cta-decoration-two">✦</div>
                    <span className="section-kicker cta-kicker">YOUR NEXT GOOD THING STARTS HERE</span>
                    <h2>Make room for<br /><em>feel-good food.</em></h2>
                    <p>Build a meal routine that works for your life, one delicious step at a time.</p>
                    <Link to="/signup" className="btn btn-light btn-lg cta-button">Get started for free <span>↗</span></Link>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
