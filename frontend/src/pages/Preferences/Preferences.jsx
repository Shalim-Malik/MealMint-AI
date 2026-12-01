import { useState } from "react";
import { savePreferences } from "../../services/preferenceService";
function Preferences() {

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

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

    };

   const handleSubmit = async (e) => {

       e.preventDefault();

       if (!formData.dietType || !formData.goal || !formData.budget || !formData.city.trim() || !formData.state.trim() || !formData.mealsPerDay) {
           setStatus({ type: "error", message: "Please complete diet, goal, budget, city, state, and meals per day." });
           return;
       }

       try {
           setSaving(true);
           setStatus({ type: "", message: "" });
           await savePreferences({ ...formData, city: formData.city.trim(), state: formData.state.trim(), mealsPerDay: Number(formData.mealsPerDay) });
           setStatus({ type: "success", message: "Preferences saved. Your meal plan can now be personalized." });

       } catch (error) {
           setStatus({ type: "error", message: error.response?.data?.message || "We couldn't save your preferences. Please try again." });
       } finally {
           setSaving(false);
       }
   };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow p-5 rounded-4">

                        <h2 className="text-center text-success fw-bold">
                            Personalize Your Meals
                        </h2>

                        <p className="text-center text-muted mb-5">
                            Tell us a few things to make your AI recommendations better.
                        </p>

                        <form onSubmit={handleSubmit} noValidate>

                            {status.message && <div className={`alert ${status.type === "success" ? "alert-success" : "alert-danger"}`} role="alert">{status.message}</div>}

                            {/* QUICK PREFERENCES */}

                            <h5 className="fw-bold mb-3">
                                🍽️ Quick Preferences
                            </h5>

                            {/* Diet */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Diet Type
                                </label>

                                <select
                                    className="form-select"
                                    name="dietType"
                                    value={formData.dietType}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Select</option>
                                    <option>Vegetarian</option>
                                    <option>Non Vegetarian</option>
                                    <option>Eggetarian</option>
                                    <option>Vegan</option>

                                </select>

                            </div>

                            {/* Goal */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Goal
                                </label>

                                <select
                                    className="form-select"
                                    name="goal"
                                    value={formData.goal}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Select</option>
                                    <option>Weight Loss</option>
                                    <option>Weight Gain</option>
                                    <option>Maintain</option>

                                </select>

                            </div>

                            {/* Budget */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Daily Food Budget
                                </label>

                                <select
                                    className="form-select"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Select</option>
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>

                                </select>

                            </div>

                            {/* City */}

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        placeholder="Greater Noida"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        State
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="state"
                                        placeholder="Uttar Pradesh"
                                        value={formData.state}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            {/* OPTIONAL SECTION */}

                            <div className="border rounded-4 p-4 mt-4 mb-4">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <h5 className="fw-bold mb-1">
                                            ✨ Personalize Further
                                        </h5>

                                        <p className="text-muted mb-0">
                                            Optional preferences for better recommendations.
                                        </p>

                                    </div>

                                    <button
                                        type="button"
                                        className="btn btn-outline-success"
                                        onClick={() =>
                                            setShowOptional(!showOptional)
                                        }
                                    >
                                        {showOptional ? "Hide" : "Add"}
                                    </button>

                                </div>

                                {showOptional && (

                                    <div className="mt-4">

                                        {/* Allergies */}

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Allergies
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Milk, Peanut"
                                                name="allergies"
                                                value={formData.allergies}
                                                onChange={handleChange}
                                            />

                                        </div>

                                        {/* Disliked Foods */}

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Foods You Dislike
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Brinjal, Mushroom"
                                                name="dislikedFoods"
                                                value={formData.dislikedFoods}
                                                onChange={handleChange}
                                            />

                                        </div>

                                        {/* Meals */}

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Meals Per Day
                                            </label>

                                            <select
                                                className="form-select"
                                                name="mealsPerDay"
                                                value={formData.mealsPerDay}
                                                onChange={handleChange}
                                                required
                                            >

                                                <option value="">Select</option>
                                                <option value="3">3</option>
                                                <option value="4">4</option>
                                                <option value="5">5</option>

                                            </select>

                                        </div>

                                        {/* Spicy */}

                                        <div className="form-check mb-2">

                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                name="spicyFood"
                                                checked={formData.spicyFood}
                                                onChange={handleChange}
                                            />

                                            <label className="form-check-label">
                                                I like spicy food
                                            </label>

                                        </div>

                                        {/* Seasonal */}

                                        <div className="form-check mb-2">

                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                name="seasonalFood"
                                                checked={formData.seasonalFood}
                                                onChange={handleChange}
                                            />

                                            <label className="form-check-label">
                                                Prefer seasonal food
                                            </label>

                                        </div>

                                        {/* AI */}

                                        <div className="form-check">

                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                name="aiAutoUpdate"
                                                checked={formData.aiAutoUpdate}
                                                onChange={handleChange}
                                            />

                                            <label className="form-check-label">
                                                Allow AI to improve recommendations automatically
                                            </label>

                                        </div>

                                    </div>

                                )}

                            </div>

                            {/* BUTTONS */}

                            <div className="d-flex gap-3">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary w-50"
                                    onClick={() =>
                                        window.history.back()
                                    }
                                >
                                    Skip for Now
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-success w-50"
                                    disabled={saving}
                                >
                                    {saving ? "Saving…" : "Save Preferences"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Preferences;
