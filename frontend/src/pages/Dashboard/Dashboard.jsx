import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateMealPlan, getTodayMealPlan } from "../../services/mealPlanService";

const mealMeta = {
    breakfast: { label: "Breakfast", icon: "☀️", tone: "sunrise" },
    lunch: { label: "Lunch", icon: "🥗", tone: "leaf" },
    snack: { label: "Snack", icon: "🍎", tone: "peach" },
    dinner: { label: "Dinner", icon: "🌙", tone: "night" },
};

function MealCard({ mealType, meal }) {
    const meta = mealMeta[mealType];
    return <article className={`meal-preview meal-preview--${meta.tone}`}>
        <div className="meal-preview__icon">{meta.icon}</div>
        <div><span className="meal-preview__label">{meta.label}</span><h3>{meal?.mealName || "Ready when you are"}</h3><p>{meal?.description || "Create your personalized plan to reveal this meal."}</p></div>
    </article>;
}

function Dashboard() {
    const navigate = useNavigate();
    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadDashboardData() {
            try { setMealPlan(await getTodayMealPlan()); }
            catch (loadError) { console.info("No meal plan available yet.", loadError); }
        }
        loadDashboardData();
    }, []);

    async function handleGenerateMealPlan() {
        try { setLoading(true); setError(""); setMealPlan(await generateMealPlan()); }
        catch (requestError) { console.error(requestError); setError(requestError.response?.data?.message || "Unable to generate your meal plan. Please try again."); }
        finally { setLoading(false); }
    }

    const planReady = Boolean(mealPlan);

    return <main className="dashboard-page">
        <style>{`
            .dashboard-page{--forest:#173d2c;--green:#168653;--mint:#e8f5ea;--cream:#f8faf6;--line:#e2ece3;color:var(--forest);padding:34px 0 68px}.dashboard-page .dash-hero{position:relative;overflow:hidden;padding:34px;border-radius:28px;background:linear-gradient(120deg,#123e2b 0%,#16734b 58%,#27a469 100%);color:#fff;box-shadow:0 20px 50px rgba(22,91,58,.2)}.dashboard-page .dash-hero:after{content:"";position:absolute;right:-76px;top:-124px;width:330px;height:330px;border:42px solid rgba(255,255,255,.09);border-radius:50%}.dashboard-page .dash-eyebrow{display:inline-flex;align-items:center;gap:8px;margin-bottom:12px;color:#d6f3de;font-size:.73rem;font-weight:800;letter-spacing:1.35px}.dashboard-page .dash-eyebrow i{width:8px;height:8px;border-radius:50%;background:#a9efbb;box-shadow:0 0 0 5px rgba(169,239,187,.16)}.dashboard-page h1{position:relative;z-index:1;margin:0;font-size:clamp(2rem,4vw,3.1rem);font-weight:800;letter-spacing:-1.8px}.dashboard-page .dash-hero p{position:relative;z-index:1;max-width:560px;margin:12px 0 0;color:#d8ecde;font-size:1.02rem;line-height:1.65}.dashboard-page .dash-hero .btn{position:relative;z-index:1;margin-top:24px;border-radius:999px;padding:11px 18px;font-weight:700}.dashboard-page .dash-hero .btn-light{color:#176943}.dashboard-page .dash-section-title{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:36px 0 17px}.dashboard-page .dash-section-title h2{margin:0;font-size:1.28rem;font-weight:800;letter-spacing:-.45px}.dashboard-page .dash-section-title span{color:#7b9082;font-size:.86rem}.dashboard-page .meal-preview{display:flex;gap:15px;min-height:156px;padding:20px;border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 9px 24px rgba(31,66,44,.05);transition:transform .2s ease,box-shadow .2s ease}.dashboard-page .meal-preview:hover{transform:translateY(-4px);box-shadow:0 15px 30px rgba(31,66,44,.11)}.dashboard-page .meal-preview__icon{display:grid;place-items:center;flex:0 0 48px;height:48px;border-radius:15px;font-size:1.4rem}.dashboard-page .sunrise .meal-preview__icon{background:#fff1d7}.dashboard-page .leaf .meal-preview__icon{background:#e3f5e6}.dashboard-page .peach .meal-preview__icon{background:#ffe9df}.dashboard-page .night .meal-preview__icon{background:#e8edfb}.dashboard-page .meal-preview__label{display:block;margin:2px 0 5px;color:#7b9082;font-size:.7rem;font-weight:800;letter-spacing:1px;text-transform:uppercase}.dashboard-page .meal-preview h3{margin:0;font-size:1.02rem;font-weight:800}.dashboard-page .meal-preview p{display:-webkit-box;overflow:hidden;margin:7px 0 0;color:#708078;font-size:.86rem;line-height:1.5;-webkit-box-orient:vertical;-webkit-line-clamp:2}.dashboard-page .dash-actions{margin-top:30px}.dashboard-page .dash-action-card{height:100%;padding:25px;border:1px solid var(--line);border-radius:22px;background:#fff;box-shadow:0 9px 24px rgba(31,66,44,.05)}.dashboard-page .dash-action-icon{display:grid;place-items:center;width:46px;height:46px;margin-bottom:19px;border-radius:14px;background:var(--mint);font-size:1.35rem}.dashboard-page .dash-action-card:nth-child(2) .dash-action-icon{background:#fff0dc}.dashboard-page .dash-action-card h2{margin:0 0 7px;font-size:1.13rem;font-weight:800}.dashboard-page .dash-action-card p{min-height:49px;margin:0 0 18px;color:#718078;font-size:.9rem;line-height:1.6}.dashboard-page .dash-action-card .btn{border-radius:999px;font-weight:700}.dashboard-page .dash-empty{padding:25px;border:1px dashed #bdd7c3;border-radius:20px;background:var(--cream);color:#64766a;text-align:center}.dashboard-page .dash-alert{margin-top:16px;border:0;border-radius:13px}@media(max-width:575px){.dashboard-page{padding-top:20px}.dashboard-page .dash-hero{padding:27px 23px;border-radius:22px}.dashboard-page .dash-section-title{align-items:flex-start;flex-direction:column;gap:5px;margin-top:29px}}
        `}</style>
        <div className="container">
            <section className="dash-hero"><div className="dash-eyebrow"><i /> YOUR DAILY NOURISHMENT</div><h1>Good food, thoughtfully planned.</h1><p>{planReady ? "Your personalized menu is ready. Discover meals made around your preferences." : "Let MealMate create a balanced menu designed around your tastes and goals."}</p><button className="btn btn-light" onClick={() => navigate("/preferences")}>Tune my preferences <span aria-hidden="true">→</span></button></section>
            <div className="dash-section-title"><div><h2>Today’s menu</h2><span>{planReady ? "A balanced day, one meal at a time." : "Your next delicious day starts here."}</span></div><button className="btn btn-sm btn-outline-success rounded-pill px-3" onClick={() => navigate("/today")}>View full plan</button></div>
            {planReady ? <div className="row g-3">{Object.keys(mealMeta).map((type) => <div className="col-sm-6 col-xl-3" key={type}><MealCard mealType={type} meal={mealPlan[type]} /></div>)}</div> : <div className="dash-empty"><div className="fs-2 mb-2">🍽️</div><strong>No plan for today yet</strong><p className="mb-0 mt-1 small">Generate one below and we’ll fill your menu with ideas.</p></div>}
            <section className="row g-4 dash-actions">
                <div className="col-md-5"><article className="dash-action-card"><div className="dash-action-icon">✨</div><h2>{planReady ? "Refresh your meal plan" : "Create your meal plan"}</h2><p>{planReady ? "Want something different? Generate a fresh set of personalized meal ideas." : "Get a full day of personalized meals in just a moment."}</p><button className="btn btn-success px-4" onClick={handleGenerateMealPlan} disabled={loading}>{loading ? "Creating your plan…" : planReady ? "Generate again" : "Generate my plan"}</button>{error && <div className="alert alert-danger dash-alert small mb-0">{error}</div>}</article></div>
                <div className="col-md-4"><article className="dash-action-card"><div className="dash-action-icon">📷</div><h2>Recipe from a photo</h2><p>Upload a dish photo and turn it into ingredient and cooking-step suggestions.</p><button className="btn btn-outline-success px-4" onClick={() => navigate("/image-recipe")}>Try photo recipe</button></article></div>
                <div className="col-md-3"><article className="dash-action-card"><div className="dash-action-icon">📅</div><h2>Weekly planner</h2><p>See the bigger picture and organize your meals for the week ahead.</p><button className="btn btn-outline-success px-4" onClick={() => navigate("/weekly")}>View week</button></article></div>
            </section>
        </div>
    </main>;
}

export default Dashboard;
