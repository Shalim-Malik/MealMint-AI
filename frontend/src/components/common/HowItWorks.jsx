function HowItWorks() {
    const steps = [
        { number: "01", icon: "☺", title: "Tell us about you", description: "Choose your food preferences, goals and the way you like to eat." },
        { number: "02", icon: "✳", title: "Get your plan", description: "MealMate AI helps shape meal ideas around the details you share." },
        { number: "03", icon: "♡", title: "Make it your routine", description: "Explore your plan, keep track and make small changes as you go." }
    ];

    return (
        <section id="how-it-works" className="how-section section-space">
            <div className="container">
                <div className="row align-items-end g-4 how-heading">
                    <div className="col-lg-7">
                        <span className="section-kicker">START SIMPLE</span>
                        <h2>Your food routine,<br /><span>in three easy steps.</span></h2>
                    </div>
                    <div className="col-lg-5"><p>No complicated rules. Just a little guidance to help you plan meals with more confidence.</p></div>
                </div>
                <div className="row g-4 steps-row">
                    {steps.map((step) => (
                        <div className="col-md-4" key={step.number}>
                            <article className="step-card">
                                <div className="step-top"><span className="step-number">{step.number}</span><span className="step-icon">{step.icon}</span></div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
