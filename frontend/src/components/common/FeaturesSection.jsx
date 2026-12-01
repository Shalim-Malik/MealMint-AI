function FeaturesSection() {
    const features = [
        { icon: "✳", tone: "mint", title: "AI meal inspiration", description: "Get meal suggestions shaped around your preferences, goals and routine.", tag: "MADE PERSONAL" },
        { icon: "◒", tone: "peach", title: "Know your nutrition", description: "See helpful nutrition information and understand what goes into your meals.", tag: "MORE AWARENESS" },
        { icon: "▤", tone: "lavender", title: "Grocery list, sorted", description: "Turn meal planning into a practical shopping list and stay organised.", tag: "SAVE TIME" },
        { icon: "▦", tone: "yellow", title: "Plan beyond today", description: "Explore daily and weekly meal plans so deciding what to eat feels easier.", tag: "STAY ON TRACK" }
    ];

    return (
        <section id="features" className="features-section section-space">
            <div className="container">
                <div className="section-heading text-center">
                    <span className="section-kicker">A BETTER WAY TO EAT</span>
                    <h2>Healthy choices,<br /><span>without the guesswork.</span></h2>
                    <p>Little tools that make everyday food decisions feel a whole lot simpler.</p>
                </div>
                <div className="row g-4 feature-grid">
                    {features.map((feature) => (
                        <div className="col-sm-6 col-xl-3" key={feature.title}>
                            <article className="feature-card h-100">
                                <div className={`feature-icon ${feature.tone}`}>{feature.icon}</div>
                                <span className="feature-tag">{feature.tag}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                                <span className="feature-arrow" aria-hidden="true">↗</span>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
