import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="row gy-4 footer-main">
                    <div className="col-lg-5">
                        <Link className="brand-lockup footer-brand" to="/"><span className="brand-mark">m</span><span>MealMate<span className="brand-ai">AI</span></span></Link>
                        <p className="footer-description">A little inspiration for a more thoughtful, feel-good food routine.</p>
                    </div>
                    <div className="col-6 col-lg-2 offset-lg-1">
                        <h4>Explore</h4>
                        <a href="/#features">Features</a>
                        <a href="/#how-it-works">How it works</a>
                        <Link to="/signup">Get started</Link>
                    </div>
                    <div className="col-6 col-lg-2">
                        <h4>Your account</h4>
                        <Link to="/login">Log in</Link>
                        <Link to="/signup">Create account</Link>
                    </div>
                    <div className="col-lg-2">
                        <h4>Made with care</h4>
                        <p className="footer-small">Thoughtful food choices, powered by technology.</p>
                    </div>
                </div>
                <div className="footer-bottom"><span>© {new Date().getFullYear()} MealMate AI. All rights reserved.</span><span>Eat well. Feel your best. <b>✳</b></span></div>
            </div>
        </footer>
    );
}

export default Footer;
