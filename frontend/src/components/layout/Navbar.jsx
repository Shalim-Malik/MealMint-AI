
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/userService";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [profile, setProfile] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        if (token) {
            getMyProfile()
                .then((data) => setProfile(data))
                .catch((err) => console.error("Profile fetch failed:", err));
        }
    }, [token]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
        window.location.reload();
    };

    const getInitials = (name) => {
        if (!name) return "U";

        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");
    };

    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-lg">
                <div className="container">

                    <Link className="navbar-brand brand-lockup" to="/">
                        <span className="brand-mark">m</span>
                        <span>MealMint<span className="brand-ai">AI</span></span>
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
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/">Home</Link>
                                    </li>

                                    <li className="nav-item">
                                        <a className="nav-link" href="/#features">Features</a>
                                    </li>

                                    <li className="nav-item">
                                        <a className="nav-link" href="/#how-it-works">
                                            How it works
                                        </a>
                                    </li>

                                    <li className="nav-item nav-login">
                                        <Link className="nav-link" to="/login">Log in</Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link to="/signup" className="btn btn-primary-green nav-cta">
                                            Get started <span>↗</span>
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/">Home</Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/dashboard">
                                            Dashboard
                                        </Link>
                                    </li>

                                    <li className="nav-item profile-nav-item">
                                        <button
                                            className={`profile-nav-trigger ${dropdownOpen ? "active" : ""}`}
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            aria-expanded={dropdownOpen}
                                        >
                                            <span className="navbar-avatar">
                                                {getInitials(profile?.fullName)}
                                            </span>

                                            <span className="navbar-user-info">
                                                <strong>
                                                    {profile?.fullName || "My Account"}
                                                </strong>

                                            </span>

                                            <span className="profile-dropdown-arrow">
                                                {dropdownOpen ? "▲" : "▼"}
                                            </span>
                                        </button>

                                        {dropdownOpen && (
                                            <div className="profile-dropdown">
                                                <div className="profile-dropdown-header">
                                                    <span className="navbar-avatar">
                                                        {getInitials(profile?.fullName)}
                                                    </span>
                                                    <div>
                                                        <strong>
                                                            {profile?.fullName || "User"}
                                                        </strong>
                                                        <small>{profile?.email || ""}</small>
                                                    </div>
                                                </div>

                                                <div className="profile-dropdown-divider"></div>

                                                <Link
                                                    to="/profile"
                                                    className="profile-dropdown-link"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <span>👤</span>
                                                    My Profile
                                                </Link>

                                                <button
                                                    className="profile-dropdown-link logout-link"
                                                    onClick={handleLogout}
                                                >
                                                    <span>↪</span>
                                                    Log out
                                                </button>
                                            </div>
                                        )}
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

