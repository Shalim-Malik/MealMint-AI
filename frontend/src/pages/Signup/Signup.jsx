import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { signup } from "../../services/authService";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+() -]{7,20}$/;

function Signup() {
    const navigate = useNavigate();
    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/dashboard", { replace: true });
        }
    }, [navigate]);
    const [formData, setFormData] = useState({ fullName: "", email: "", password: "", confirmPassword: "", phoneNumber: "" });
    const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
    const change = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.fullName.trim().length < 2) return setError("Enter your full name (at least 2 characters).");
        if (!emailPattern.test(formData.email.trim())) return setError("Enter a valid email address.");
        if (!phonePattern.test(formData.phoneNumber.trim())) return setError("Enter a valid phone number.");
        if (formData.password.length < 8 || !/[A-Za-z]/.test(formData.password) || !/\d/.test(formData.password)) return setError("Use 8+ characters with at least one letter and one number.");
        if (formData.password !== formData.confirmPassword) return setError("Passwords do not match.");
        setError(""); setLoading(true);
        try { await signup({ ...formData, fullName: formData.fullName.trim(), email: formData.email.trim().toLowerCase(), phoneNumber: formData.phoneNumber.trim() }); navigate("/login", { replace: true }); }
        catch (requestError) { setError(requestError.response?.data?.message || "We couldn't create your account. Please try again."); }
        finally { setLoading(false); }
    };
    return <main className="auth-page"><section className="auth-panel auth-intro"><Link className="brand" to="/"><span>m</span>MealMint <b>AI</b></Link><p className="eyebrow">A BETTER WAY TO PLAN MEALS</p><h1>Good food. A routine you’ll love.</h1><p className="auth-copy">Bring your food preferences together and get meal inspiration that works in the real world.</p><div className="trust-list"><p>✦ Made around your preferences</p><p>✦ Easy ideas for every day</p><p>✦ Start with a free account</p></div></section><section className="auth-panel auth-form-panel"><div className="auth-form-wrap"><Link className="back-home" to="/">← Back to home</Link><p className="eyebrow">CREATE YOUR ACCOUNT</p><h2>Start your food journey</h2><p className="muted">A few details and we’ll personalize the experience.</p><form noValidate onSubmit={handleSubmit}><label>Full name<input name="fullName" autoComplete="name" value={formData.fullName} onChange={change} placeholder="Your name" /></label><label>Email address<input type="email" name="email" autoComplete="email" value={formData.email} onChange={change} placeholder="you@example.com" /></label><label>Phone number<input type="tel" name="phoneNumber" autoComplete="tel" value={formData.phoneNumber} onChange={change} placeholder="+91 98765 43210" /></label><label>Password<input type="password" name="password" autoComplete="new-password" value={formData.password} onChange={change} placeholder="8+ characters, letters and numbers" /></label><label>Confirm password<input type="password" name="confirmPassword" autoComplete="new-password" value={formData.confirmPassword} onChange={change} placeholder="Repeat your password" /></label>{error && <div className="form-alert" role="alert">{error}</div>}<button className="btn btn-success auth-submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></div></section></main>;
}
export default Signup;
