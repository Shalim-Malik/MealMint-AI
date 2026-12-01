import { Link } from "react-router-dom";

function HeroSection() {
    return (
        <section className="hero-section">
            <div className="hero-orb hero-orb-one" />
            <div className="hero-orb hero-orb-two" />
            <div className="container hero-container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6 hero-copy">
                        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY AI FOOD COMPANION</div>
                        <h1>Eat well.<br />Feel <span>your best.</span></h1>
                        <p className="hero-description">
                            Healthy eating, made personal. Get meal ideas that fit your goals,
                            your food preferences and your everyday routine.
                        </p>
                        <div className="hero-actions">
                            <Link to="/signup" className="btn btn-primary-green btn-lg">Build my meal plan <span>↗</span></Link>
                            <a href="#how-it-works" className="btn btn-soft btn-lg"><span className="play-icon">▶</span> See how it works</a>
                        </div>
                        <div className="hero-note">
                            <div className="avatar-stack" aria-hidden="true"><span>🥑</span><span>🥕</span><span>🍓</span></div>
                            <p><strong>A little more balance,</strong><br />one meal at a time.</p>
                        </div>
                    </div>

                    <div className="col-lg-6 hero-visual-wrap">
                        <div className="hero-image-frame">
                            <img
                                className="hero-food-image"
                                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85"
                                alt="Fresh colourful bowl with vegetables and healthy ingredients"
                            />
                            <div className="image-label"><span className="label-sparkle">✳</span><span>Fresh ideas, made for you</span></div>
                        </div>
                        <div className="floating-card plan-card">
                            <div className="floating-card-icon">🥗</div>
                            <div><span className="mini-label">YOUR PLAN, YOUR WAY</span><strong>Meals that fit your goals</strong></div>
                            <span className="card-check">✓</span>
                        </div>
                        <div className="floating-card balance-card">
                            <span className="balance-icon">✦</span>
                            <div><span className="mini-label">A HEALTHIER ROUTINE</span><strong>One choice at a time</strong></div>
                        </div>
                        <div className="hero-sticker">Good food<br /><em>good mood.</em> ☺</div>
                    </div>
                </div>
            </div>
            <div className="hero-bottom container">
                <span>MADE FOR REAL-LIFE ROUTINES</span>
                <div><span>✳</span> Personalised ideas</div>
                <div><span>✳</span> Simple food choices</div>
                <div><span>✳</span> Less meal-time stress</div>
            </div>
        </section>
    );
}

export default HeroSection;
