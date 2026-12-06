
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    generateMealPlan,
    getTodayMealPlan
} from "../../services/mealPlanService";
import "./Dashboard.css";

const mealMeta = {
    breakfast: { label: "Breakfast", icon: "☀️", tone: "breakfast" },
    lunch: { label: "Lunch", icon: "🥗", tone: "lunch" },
    snack: { label: "Snack", icon: "🍎", tone: "snack" },
    dinner: { label: "Dinner", icon: "🌙", tone: "dinner" }
};

const menuItems = [
    { label: "Dashboard", icon: "⌂", path: "/dashboard" },
    { label: "Today's Meals", icon: "☀", path: "/today" },
    { label: "Weekly Planner", icon: "▦", path: "/weekly" },
    { label: "Preferences", icon: "⚙", path: "/preferences" },
    { label: "Recipe from Image", icon: "▧", path: "/image-recipe" }
];

function MealCard({ mealType, meal }) {
    const meta = mealMeta[mealType];

    return (
        <article className={`meal-card meal-card--${meta.tone}`}>
            <div className="meal-card-top">
                <span className="meal-card-icon">{meta.icon}</span>
                <span className="meal-card-label">{meta.label}</span>
            </div>

            <h3>{meal?.mealName || "Meal not available"}</h3>

            <p>
                {meal?.description ||
                    "Generate your meal plan to discover today's meal."}
            </p>

            <span className="meal-card-footer">
                {meal ? "Your planned meal" : "Awaiting meal plan"}
            </span>
        </article>
    );
}

function Dashboard() {
    const navigate = useNavigate();

    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [error, setError] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        async function loadDashboardData() {
            try {
                const data = await getTodayMealPlan();
                setMealPlan(data);
            } catch (loadError) {
                console.info("No meal plan available yet.", loadError);
            } finally {
                setInitialLoading(false);
            }
        }

        loadDashboardData();
    }, []);

    async function handleGenerateMealPlan() {
        try {
            setLoading(true);
            setError("");

            const data = await generateMealPlan();
            setMealPlan(data);
        } catch (requestError) {
            console.error(requestError);
            setError(
                requestError.response?.data?.message ||
                "Unable to generate your meal plan. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    const planReady = Boolean(mealPlan);

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <main className="dashboard-page">

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={`dashboard-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

              <div className="sidebar-brand">
                  <button
                      className="menu-toggle"
                      onClick={() => setSidebarOpen((prev) => !prev)}
                      aria-label="Toggle navigation menu"
                      aria-expanded={sidebarOpen}
                  >
                      <span></span>
                      <span></span>
                      <span></span>
                  </button>



                  <button
                      className="sidebar-close"
                      onClick={() => setSidebarOpen(false)}
                      aria-label="Close menu"
                  >
                      ×
                  </button>
              </div>

                <div className="sidebar-section-label">MENU</div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <button
                            key={item.path}
                            className={`sidebar-link ${index === 0 ? "active" : ""}`}
                            onClick={() => {
                                navigate(item.path);
                                setSidebarOpen(false);
                            }}
                        >
                            <span className="sidebar-link-icon">{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-help">
                        <span>🌱</span>
                        <strong>Eat better, every day.</strong>
                        <p>Small healthy choices make a big difference.</p>
                    </div>

                    <button className="sidebar-link logout-link" onClick={handleLogout}>
                        <span className="sidebar-link-icon">↪</span>
                        Logout
                    </button>
                </div>
            </aside>

            <div className="dashboard-main">



                <div className="dashboard-content">

                    <section className="dashboard-welcome">
                        <div>
                            <span className="dashboard-date">{today}</span>
                            <h1>Your meals for today.</h1>
                            <p>
                                {planReady
                                    ? "Your personalized meals are ready. Let's make today delicious."
                                    : "A balanced day starts with a thoughtful meal plan."}
                            </p>
                        </div>

                        <div className="welcome-decoration">🌿</div>
                    </section>

                    <section className="today-section">

                        <div className="section-heading">
                            <div>
                                <span className="section-kicker">YOUR DAILY MENU</span>
                                <h2>Today's Meals</h2>
                            </div>

                            <button
                                className="view-plan-button"
                                onClick={() => navigate("/today")}
                            >
                                Full plan →
                            </button>
                        </div>

                        {initialLoading ? (
                            <div className="dashboard-empty">
                                <div className="loading-spinner"></div>
                                <p>Loading your meals...</p>
                            </div>
                        ) : planReady ? (
                            <div className="meal-grid">
                                {Object.keys(mealMeta).map((type) => (
                                    <MealCard
                                        key={type}
                                        mealType={type}
                                        meal={mealPlan[type]}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="dashboard-empty">
                                <span className="empty-icon">🍽️</span>
                                <h3>No meal plan yet</h3>
                                <p>
                                    Create your personalized daily meal plan
                                    to see your breakfast, lunch and dinner here.
                                </p>
                                <button
                                    className="generate-button"
                                    onClick={handleGenerateMealPlan}
                                    disabled={loading}
                                >
                                    {loading ? "Creating plan..." : "Create today's meal plan"}
                                </button>
                            </div>
                        )}

                    </section>

                    {error && (
                        <div className="dashboard-error" role="alert">
                            {error}
                        </div>
                    )}

                    {planReady && (
                        <section className="refresh-section">
                            <div>
                                <span className="section-kicker">YOUR DAILY ROUTINE</span>
                                <h3>Want something different?</h3>
                                <p>Generate a fresh personalized meal plan.</p>
                            </div>

                            <button
                                className="generate-button"
                                onClick={handleGenerateMealPlan}
                                disabled={loading}
                            >
                                {loading ? "Generating..." : "↻ Generate again"}
                            </button>
                        </section>
                    )}

                    <footer className="dashboard-footer">
                        <span>© {new Date().getFullYear()} MealMint AI</span>
                        <span>Eat well. Feel your best. 🌱</span>
                    </footer>

                </div>
            </div>

        </main>
    );
}

export default Dashboard;

