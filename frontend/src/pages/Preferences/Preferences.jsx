import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { savePreferences } from "../../services/preferenceService";
import "./Preferences.css";

function Preferences() {
    const navigate = useNavigate();

    const [showOptional, setShowOptional] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });
    const [saving, setSaving] = useState(false);



    const [formData, setFormData] = useState({
        dietType: "",
        goal: "",
        budget: "",
        city: "",
        state: "",
        allergies: "",
        dislikedFoods: "",
        mealsPerDay: "3",
        spicyFood: false,
        seasonalFood: false,
        aiAutoUpdate: true
    });


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.dietType ||
            !formData.goal ||
            !formData.budget ||
            !formData.city.trim() ||
            !formData.state.trim() ||
            !formData.mealsPerDay
        ) {
            setStatus({
                type: "error",
                message: "Please complete all required preferences."
            });
            return;
        }

        try {
            setSaving(true);
            setStatus({ type: "", message: "" });

            await savePreferences({
                ...formData,
                city: formData.city.trim(),
                state: formData.state.trim(),
                mealsPerDay: Number(formData.mealsPerDay)
            });
        navigate("/dashboard", { replace: true });

            setStatus({
                type: "success",
                message: "Preferences saved successfully! Your meals can now be personalized."
            });

        } catch (error) {
            setStatus({
                type: "error",
                message:
                    error.response?.data?.message ||
                    "We couldn't save your preferences. Please try again."
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="preferences-page py-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-7">

                        {/* HEADER */}
                        <div className="text-center mb-4">
                            <div className="preferences-icon mb-3">
                                🥗
                            </div>

                            <h2 className="fw-bold mb-2">
                                Personalize Your Meals
                            </h2>

                            <p className="text-muted mb-0">
                                Tell us about your food habits and goals.
                                We'll use these preferences to personalize
                                your meal recommendations.
                            </p>
                        </div>

                        {/* FORM CARD */}
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 p-md-5">

                                <form onSubmit={handleSubmit} noValidate>

                                    {/* STATUS */}
                                    {status.message && (
                                        <div
                                            className={`alert ${
                                                status.type === "success"
                                                    ? "alert-success"
                                                    : "alert-danger"
                                            } rounded-3`}
                                            role="alert"
                                        >
                                            {status.message}
                                        </div>
                                    )}

                                    {/* BASIC PREFERENCES */}
                                    <div className="mb-4">
                                        <h5 className="fw-bold mb-1">
                                            🍽️ Your Food Preferences
                                        </h5>

                                        <p className="text-muted small mb-4">
                                            These details help us understand
                                            what kind of meals you prefer.
                                        </p>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">
                                                Diet Type <span className="text-danger">*</span>
                                            </label>

                                            <select
                                                className="form-select py-2"
                                                name="dietType"
                                                value={formData.dietType}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select your diet</option>
                                                <option>Vegetarian</option>
                                                <option>Non Vegetarian</option>
                                                <option>Eggetarian</option>
                                                <option>Vegan</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">
                                                Your Goal <span className="text-danger">*</span>
                                            </label>

                                            <select
                                                className="form-select py-2"
                                                name="goal"
                                                value={formData.goal}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select your goal</option>
                                                <option>Weight Loss</option>
                                                <option>Weight Gain</option>
                                                <option>Maintain</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">
                                                Daily Food Budget <span className="text-danger">*</span>
                                            </label>

                                            <select
                                                className="form-select py-2"
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select your budget</option>
                                                <option>Low</option>
                                                <option>Medium</option>
                                                <option>High</option>
                                            </select>
                                        </div>
                                    </div>

                                    <hr className="my-4" />

                                    {/* LOCATION */}
                                    <div className="mb-4">
                                        <h5 className="fw-bold mb-1">
                                            📍 Your Location
                                        </h5>

                                        <p className="text-muted small mb-3">
                                            Helps us consider local and seasonal food options.
                                        </p>

                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-semibold">
                                                    City <span className="text-danger">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control py-2"
                                                    name="city"
                                                    placeholder="e.g. Greater Noida"
                                                    value={formData.city}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-semibold">
                                                    State <span className="text-danger">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control py-2"
                                                    name="state"
                                                    placeholder="e.g. Uttar Pradesh"
                                                    value={formData.state}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <hr className="my-4" />

                                    {/* OPTIONAL PREFERENCES */}
                                    <div className="optional-preferences rounded-4 p-3 p-md-4">

                                        <div className="d-flex justify-content-between align-items-center gap-3">
                                            <div>
                                                <h5 className="fw-bold mb-1">
                                                    ✨ Personalize Further
                                                </h5>

                                                <p className="text-muted small mb-0">
                                                    Optional details for better recommendations.
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                className="btn btn-outline-success btn-sm px-3"
                                                onClick={() => setShowOptional(!showOptional)}
                                                aria-expanded={showOptional}
                                            >
                                                {showOptional ? "Hide" : "Customize"}
                                            </button>
                                        </div>

                                        {showOptional && (
                                            <div className="mt-4">

                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">
                                                        Food Allergies
                                                    </label>

                                                    <input
                                                        type="text"
                                                        className="form-control py-2"
                                                        placeholder="e.g. Milk, Peanut"
                                                        name="allergies"
                                                        value={formData.allergies}
                                                        onChange={handleChange}
                                                    />

                                                    <small className="text-muted">
                                                        Mention ingredients you need to avoid.
                                                    </small>
                                                </div>

                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">
                                                        Foods You Dislike
                                                    </label>

                                                    <input
                                                        type="text"
                                                        className="form-control py-2"
                                                        placeholder="e.g. Brinjal, Mushroom"
                                                        name="dislikedFoods"
                                                        value={formData.dislikedFoods}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className="mb-4">
                                                    <label className="form-label fw-semibold">
                                                        Meals Per Day
                                                    </label>

                                                    <select
                                                        className="form-select py-2"
                                                        name="mealsPerDay"
                                                        value={formData.mealsPerDay}
                                                        onChange={handleChange}
                                                    >
                                                        <option value="3">3 Meals</option>
                                                        <option value="4">4 Meals</option>
                                                        <option value="5">5 Meals</option>
                                                    </select>
                                                </div>

                                                <div className="preferences-checkboxes">

                                                    <div className="form-check mb-3">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="spicyFood"
                                                            name="spicyFood"
                                                            checked={formData.spicyFood}
                                                            onChange={handleChange}
                                                        />

                                                        <label
                                                            className="form-check-label"
                                                            htmlFor="spicyFood"
                                                        >
                                                            I enjoy spicy food 🌶️
                                                        </label>
                                                    </div>

                                                    <div className="form-check mb-3">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="seasonalFood"
                                                            name="seasonalFood"
                                                            checked={formData.seasonalFood}
                                                            onChange={handleChange}
                                                        />

                                                        <label
                                                            className="form-check-label"
                                                            htmlFor="seasonalFood"
                                                        >
                                                            Prefer seasonal food
                                                        </label>
                                                    </div>

                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="aiAutoUpdate"
                                                            name="aiAutoUpdate"
                                                            checked={formData.aiAutoUpdate}
                                                            onChange={handleChange}
                                                        />

                                                        <label
                                                            className="form-check-label"
                                                            htmlFor="aiAutoUpdate"
                                                        >
                                                            Allow AI to improve recommendations automatically
                                                        </label>
                                                    </div>

                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* ACTION BUTTONS */}
                                    <div className="d-flex flex-column flex-sm-row gap-3 mt-4">

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary flex-fill py-2"
                                            onClick={() => window.history.back()}
                                            disabled={saving}
                                        >
                                            Skip for Now
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-success flex-fill py-2 fw-semibold"
                                            disabled={saving}
                                        >
                                            {saving ? "Saving..." : "Save Preferences →"}
                                        </button>

                                    </div>

                                    <p className="text-muted text-center small mt-3 mb-0">
                                        * Required fields
                                    </p>

                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Preferences;

