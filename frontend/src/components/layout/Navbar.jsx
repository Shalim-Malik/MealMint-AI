import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-lg">
                <div className="container">
                    <Link className="navbar-brand brand-lockup" to="/" aria-label="MealMate AI home">
                        <span className="brand-mark">m</span>
                        <span>MealMate<span className="brand-ai">AI</span></span>
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mealMateNav"
                        aria-controls="mealMateNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className="collapse navbar-collapse" id="mealMateNav">
                        <ul className="navbar-nav ms-auto align-items-lg-center nav-links">
                            {!token ? (
                                <>
                                    <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                                    <li className="nav-item"><a className="nav-link" href="/#features">Features</a></li>
                                    <li className="nav-item"><a className="nav-link" href="/#how-it-works">How it works</a></li>
                                    <li className="nav-item nav-login"><Link className="nav-link" to="/login">Log in</Link></li>
                                    <li className="nav-item"><Link to="/signup" className="btn btn-primary-green nav-cta">Get started <span aria-hidden="true">↗</span></Link></li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
                                    <li className="nav-item"><Link className="nav-link" to="/preferences">Preferences</Link></li>
                                    <li className="nav-item"><Link className="nav-link" to="/today">Today</Link></li>
                                    <li className="nav-item"><Link className="nav-link" to="/weekly">Weekly plan</Link></li>
                                    <li className="nav-item">
                                        <button className="btn btn-outline-green nav-cta" onClick={() => {
                                            localStorage.removeItem("token");
                                            navigate("/login");
                                        }}>Log out</button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
