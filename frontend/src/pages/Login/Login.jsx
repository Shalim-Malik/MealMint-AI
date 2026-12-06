
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { login } from "../../services/authService";
import {
    getMyProfile,
    getPreferencesByUserId
} from "../../services/userService";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/dashboard", { replace: true });
        }
    }, [navigate]);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const change = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };


const handleSubmit = async (event) => {
    event.preventDefault();

    if (!emailPattern.test(formData.email.trim())) {
        return setError("Enter a valid email address.");
    }

    if (!formData.password) {
        return setError("Enter your password.");
    }

    setError("");
    setLoading(true);

    try {
        // Step 1: Login
        const response = await login({
            ...formData,
            email: formData.email.trim().toLowerCase()
        });

        // Step 2: Store JWT
        localStorage.setItem("token", response.token);

        // Step 3: Fetch user profile
        const user = await getMyProfile();

        // Step 4: Check preferences
        try {
            await getPreferencesByUserId(user.id);

            // Preferences exist
            navigate("/dashboard", { replace: true });

        } catch (preferenceError) {
            if (preferenceError.response?.status === 404) {
                navigate("/preferences", { replace: true });
            } else {
                throw preferenceError;
            }
        }

    } catch (requestError) {
        // Keep token if login succeeded but profile/preferences check failed
        if (!localStorage.getItem("token")) {
            setError(
                requestError.response?.data?.message ||
                "We couldn't sign you in. Please check your details and try again."
            );
        } else {
            setError(
                "Unable to load your account details. Please try again."
            );
        }
    } finally {
        setLoading(false);
    }
};


    return (
        <main className="auth-page">

            <section className="auth-panel auth-intro">

                <Link className="brand" to="/">
                    <span>m</span>MealMint <b>AI</b>
                </Link>

                <p className="eyebrow">
                    YOUR EVERYDAY FOOD COMPANION
                </p>

                <h1>
                    Make healthy eating feel effortless.
                </h1>

                <p className="auth-copy">
                    Personalized plans, practical recipes, and a
                    smarter food routine—made for your life.
                </p>

                <div className="trust-list">
                    <p>✦ Personalized meal ideas</p>
                    <p>✦ Preferences that stay in sync</p>
                    <p>✦ Simple, nourishing routines</p>
                </div>

            </section>

            <section className="auth-panel auth-form-panel">

                <div className="auth-form-wrap">

                    <Link className="back-home" to="/">
                        ← Back to home
                    </Link>

                    <p className="eyebrow">
                        WELCOME BACK
                    </p>

                    <h2>
                        Sign in to MealMint
                    </h2>

                    <p className="muted">
                        Pick up where your next meal left off.
                    </p>

                    <form noValidate onSubmit={handleSubmit}>

                        <label>
                            Email address

                            <input
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={change}
                                placeholder="you@example.com"
                            />
                        </label>

                        <label>
                            Password

                            <input
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                value={formData.password}
                                onChange={change}
                                placeholder="Enter your password"
                            />
                        </label>

                        {error && (
                            <div className="form-alert" role="alert">
                                {error}
                            </div>
                        )}

                        <button
                            className="btn btn-success auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Signing in…" : "Sign in"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        New to MealMint?{" "}
                        <Link to="/signup">
                            Create an account
                        </Link>
                    </p>

                </div>

            </section>

        </main>
    );
}

export default Login;

