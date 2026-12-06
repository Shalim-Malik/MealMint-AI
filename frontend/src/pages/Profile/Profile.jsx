
import { useEffect, useState } from "react";
import {
    getMyProfile,
    updateMyProfile
} from "../../services/userService";
import "./Profile.css";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getMyProfile();
            setProfile(data);
            setFormData({
                fullName: data.fullName || "",
                phoneNumber: data.phoneNumber || "",
                gender: data.gender || "",
                heightCm: data.heightCm ?? "",
                weightKg: data.weightKg ?? "",
                city: data.city || "",
                state: data.state || "",
                country: data.country || ""
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let ignore = false;

        const loadProfile = async () => {
            try {
                setError("");

                const data = await getMyProfile();

                if (ignore) return;

                setProfile(data);
                setFormData({
                    fullName: data.fullName || "",
                    phoneNumber: data.phoneNumber || "",
                    gender: data.gender || "",
                    heightCm: data.heightCm ?? "",
                    weightKg: data.weightKg ?? "",
                    city: data.city || "",
                    state: data.state || "",
                    country: data.country || ""
                });
            } catch (err) {
                if (ignore) return;

                setError(
                    err.response?.data?.message ||
                    "Unable to load your profile. Please try again."
                );
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadProfile();

        return () => {
            ignore = true;
        };
    }, []);



    const getInitials = (name) => {
        if (!name) return "U";

        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");
    };

    const displayValue = (value) => {
        return value !== null && value !== undefined && value !== ""
            ? value
            : "Not provided";
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEdit = () => {
        setFormData({
            fullName: profile.fullName || "",
            phoneNumber: profile.phoneNumber || "",
            gender: profile.gender || "",
            heightCm: profile.heightCm ?? "",
            weightKg: profile.weightKg ?? "",
            city: profile.city || "",
            state: profile.state || "",
            country: profile.country || ""
        });

        setSuccess("");
        setEditing(true);
    };

    const handleCancel = () => {
        setFormData({
            fullName: profile.fullName || "",
            phoneNumber: profile.phoneNumber || "",
            gender: profile.gender || "",
            heightCm: profile.heightCm ?? "",
            weightKg: profile.weightKg ?? "",
            city: profile.city || "",
            state: profile.state || "",
            country: profile.country || ""
        });

        setEditing(false);
        setError("");
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                ...formData,
                heightCm: formData.heightCm === ""
                    ? null : Number(formData.heightCm),
                weightKg: formData.weightKg === ""
                    ? null : Number(formData.weightKg)
            };

            const updatedData = await updateMyProfile(payload);

            setProfile(updatedData);
            setEditing(false);
            setSuccess("Profile updated successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update profile. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const renderField = (label, name, value, type = "text") => (
        <div className="profile-detail">
            <span>{label}</span>

            {editing ? (
                <input
                    type={type}
                    name={name}
                    value={formData[name] ?? ""}
                    onChange={handleChange}
                    className="profile-edit-input"
                    min={type === "number" ? "0" : undefined}
                />
            ) : (
                <strong>
                    {displayValue(value)}
                </strong>
            )}
        </div>
    );

    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-state">
                    <div className="profile-spinner"></div>
                    <p>Loading your profile...</p>
                </div>
            </div>
        );
    }

    if (error && !profile) {
        return (
            <div className="profile-page">
                <div className="profile-state">
                    <div className="profile-error-icon">!</div>
                    <h3>Something went wrong</h3>
                    <p>{error}</p>
                    <button className="profile-retry-btn" onClick={fetchProfile}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    if (!profile) return null;


    return (
        <main className="profile-page">
            <div className="profile-container">

                <div className="profile-heading">
                    <div>
                        <span className="profile-eyebrow">YOUR ACCOUNT</span>
                        <h1>My Profile</h1>
                        <p>Manage your personal information and account details.</p>
                    </div>

                    {!editing && (
                        <button
                            className="profile-retry-btn"
                            onClick={handleEdit}
                        >
                            Edit Profile
                        </button>
                    )}
                </div>

                {error && <p className="profile-error-message">{error}</p>}
                {success && <p className="profile-success-message">{success}</p>}

                <section className="profile-hero">
                    <div className="profile-avatar">
                        {getInitials(profile.fullName)}
                    </div>

                    <div className="profile-hero-info">
                        <h2>{displayValue(profile.fullName)}</h2>
                        <p>{displayValue(profile.email)}</p>
                        <span className="profile-role">
                            {displayValue(profile.roleName)}
                        </span>
                    </div>

                    <div className="profile-account-status">
                        <span className="profile-status-dot"></span>
                        {displayValue(profile.accountStatus)}
                    </div>
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h3>Personal Information</h3>
                            <p>Your basic account information</p>
                        </div>
                        <span className="profile-section-icon">01</span>
                    </div>

                    <div className="profile-details-grid">
                        {renderField("Full Name", "fullName", profile.fullName)}
                        <div className="profile-detail">
                            <span>Email Address</span>
                            <strong>{displayValue(profile.email)}</strong>
                        </div>
                        {renderField("Phone Number", "phoneNumber", profile.phoneNumber)}
                        <div className="profile-detail">
                            <span>Gender</span>
                            {editing ? (
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="profile-edit-input"
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                    <option value="Prefer not to say">Prefer not to say</option>
                                </select>
                            ) : (
                                <strong>{displayValue(profile.gender)}</strong>
                            )}
                        </div>
                    </div>
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h3>Health Information</h3>
                            <p>Details used for personalized meal planning</p>
                        </div>
                        <span className="profile-section-icon">02</span>
                    </div>

                    <div className="profile-details-grid">
                        {renderField(
                            "Height (cm)",
                            "heightCm",
                            profile.heightCm != null ? `${profile.heightCm} cm` : null,
                            "number"
                        )}
                        {renderField(
                            "Weight (kg)",
                            "weightKg",
                            profile.weightKg != null ? `${profile.weightKg} kg` : null,
                            "number"
                        )}
                    </div>
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h3>Location</h3>
                            <p>Your registered location</p>
                        </div>
                        <span className="profile-section-icon">03</span>
                    </div>

                    <div className="profile-details-grid">
                        {renderField("City", "city", profile.city)}
                        {renderField("State", "state", profile.state)}
                        {renderField("Country", "country", profile.country)}
                    </div>
                </section>

                <section className="profile-section profile-verification">
                    <div>
                        <h3>Email Verification</h3>
                        <p>
                            {profile.emailVerified
                                ? "Your email address is verified."
                                : "Your email address is not verified yet."}
                        </p>
                    </div>

                    <span className={`profile-verification-badge ${
                        profile.emailVerified ? "verified" : "unverified"
                    }`}>
                        {profile.emailVerified ? "Verified" : "Not verified"}
                    </span>
                </section>

                {editing && (
                    <div className="profile-edit-actions">
                        <button
                            className="profile-cancel-btn"
                            onClick={handleCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            className="profile-save-btn"
                            onClick={handleSave}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                )}

                <div className="profile-footer-note">
                    <span>🌿</span>
                    Your profile helps MealMint AI personalize your meal experience.
                </div>

            </div>
        </main>
    );
}

export default Profile;
