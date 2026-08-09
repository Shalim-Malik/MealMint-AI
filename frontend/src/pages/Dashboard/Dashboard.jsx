import { useEffect, useState } from "react";
import LogoutButton from "../../components/LogoutButton";
import { useNavigate } from "react-router-dom";

import {
    generateMealPlan,
    getTodayMealPlan
} from "../../services/mealPlanService";


function Dashboard() {

    const navigate = useNavigate();

    const [mealPlan, setMealPlan] = useState(null);
        useEffect(() => {

            const loadTodayMealPlan = async () => {

                try {

                    const data = await getTodayMealPlan();

                    setMealPlan(data);

                } catch (error) {
                      console.error("Failed to load today's meal plan:", error);
                  }
            };

            loadTodayMealPlan();

        }, []);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

const handleGenerateMealPlan = async () => {

    try {

        setLoading(true);
        setError("");

        const data = await generateMealPlan();

        setMealPlan(data);

    } catch (error) {

        console.error(error);
        setError("Unable to generate meal plan.");

    } finally {

        setLoading(false);

    }

};
const MealCard = ({ title, meal }) => {

    if (!meal) return null;

    return (
        <div className="card shadow-sm p-4 rounded-4 h-100">

            <h4 className="text-success fw-bold">
                {title}
            </h4>

            <hr />

            <h5>{meal.mealName}</h5>

            <p className="text-muted">
                {meal.description}
            </p>

            <div className="row text-center mb-3">

                <div className="col-4">
                    <strong>{meal.calories}</strong>
                    <small className="d-block text-muted">
                        Calories
                    </small>
                </div>

                <div className="col-4">
                    <strong>{meal.protein}g</strong>
                    <small className="d-block text-muted">
                        Protein
                    </small>
                </div>

                <div className="col-4">
                    <strong>{meal.preparationTime} min</strong>
                    <small className="d-block text-muted">
                        Prep Time
                    </small>
                </div>

            </div>

            <p>
                <strong>Ingredients:</strong><br />
                {meal.ingredients}
            </p>

            <p>
                <strong>Recipe:</strong><br />
                {meal.recipe}
            </p>

        </div>
    );
};
    return (

        <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-5">

                <div>

                    <h1 className="fw-bold">

                        👋 Welcome to MealMate AI

                    </h1>

                    <p className="text-muted">

                        Your personalized AI nutrition dashboard.

                    </p>

                </div>

                <LogoutButton />

            </div>

            <div className="row g-4">

               <div className="col-md-12">

                   <div className="card shadow-sm p-4 rounded-4">

                       <h4>🍽️ Today's Meal</h4>

                       <hr />

                       {!mealPlan ? (

                           <p className="text-muted">
                               Generate your personalized meal plan to see today's meals.
                           </p>

                       ) : (

                           <div className="row g-4">

                               <div className="col-md-6">
                                   <MealCard
                                       title="🌅 Breakfast"
                                       meal={mealPlan.breakfast}
                                   />
                               </div>

                               <div className="col-md-6">
                                   <MealCard
                                       title="☀️ Lunch"
                                       meal={mealPlan.lunch}
                                   />
                               </div>

                               <div className="col-md-6">
                                   <MealCard
                                       title="🍎 Snack"
                                       meal={mealPlan.snack}
                                   />
                               </div>

                               <div className="col-md-6">
                                   <MealCard
                                       title="🌙 Dinner"
                                       meal={mealPlan.dinner}
                                   />
                               </div>

                           </div>

                       )}

                   </div>

               </div>

                <div className="col-md-6">

                    <div className="card shadow-sm p-4 rounded-4">

                        <h4>🤖 AI Meal Planner</h4>

                        <hr />

                        {error && (
                            <p className="text-danger">
                                {error}
                            </p>
                        )}

                        {mealPlan ? (
                            <div>
                                <h5 className="text-success">
                                    Your AI Meal Plan is Ready 🎉
                                </h5>

                                <p className="mb-3">
                                    Personalized meals generated according to your preferences.
                                </p>

                                <button
                                    className="btn btn-success"
                                    onClick={handleGenerateMealPlan}
                                    disabled={loading}
                                >
                                    {loading ? "Generating..." : "Generate Again"}
                                </button>
                            </div>
                        ) : (
                            <div>
                                <p>
                                    Generate a personalized meal plan using AI.
                                </p>

                                <button
                                    className="btn btn-success"
                                    onClick={handleGenerateMealPlan}
                                    disabled={loading}
                                >
                                    {loading ? "Generating..." : "Generate Meal Plan"}
                                </button>
                            </div>
                        )}

                    </div>

                </div>
                <div className="col-md-12">

                    <div className="card shadow-sm p-4 rounded-4">

                        <div className="d-flex justify-content-between align-items-center">

                            <div>

                                <h4>⚙ Complete Your Preferences</h4>

                                <p className="text-muted mb-0">
                                    Improve AI meal recommendations by completing your profile.
                                </p>

                            </div>

                            <button
                                className="btn btn-success"
                                onClick={() => navigate("/preferences")}
                            >
                                Complete Profile
                            </button>

                        </div>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card shadow-sm p-4 rounded-4">

                        <h4>🛒 Grocery List</h4>

                        <hr />

                        <p>No grocery list available.</p>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card shadow-sm p-4 rounded-4">

                        <h4>📅 Weekly Planner</h4>

                        <hr />

                        <p>Your weekly meal plan will appear here.</p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;