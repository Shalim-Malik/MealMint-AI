import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
    generateMealPlan,
    getTodayMealPlan,

} from "../../services/mealPlanService";


function Dashboard() {

    const navigate = useNavigate();

    const [mealPlan, setMealPlan] = useState(null);

       useEffect(() => {

           const loadDashboardData = async () => {

               try {

                   const mealData = await getTodayMealPlan();
                   setMealPlan(mealData);

               } catch (error) {

                   console.error("Failed to load today's meal plan:", error);
               }


           };

           loadDashboardData();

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
        setError(error.response?.data?.message || "Unable to generate your meal plan right now. Please check your preferences and try again.");

    } finally {

        setLoading(false);

    }

};
const MealCard = ({ title, meal }) => {

    if (!meal) return null;

    return (
        <div className="card shadow-sm p-4 rounded-4 h-100">

            <h5 className="text-success fw-bold mb-3">
                {title}
            </h5>

            <h5 className="mb-0">
                {meal.mealName}
            </h5>

        </div>
    );
};

    return (

        <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        🤖 AI Meal Planner
                    </h2>

                    <p className="text-muted mb-0">
                        Your personalized AI nutrition dashboard.
                    </p>
                </div>

                <button
                    className="btn btn-outline-success"
                    onClick={() => navigate("/preferences")}
                >
                    Complete Preferences
                </button>

            </div>

            <div className="row g-4">

               <div className="col-md-12">

                   <div className="card shadow-sm p-4 rounded-4">

                     <div className="d-flex justify-content-between align-items-center">

                         <h4>🍽️ Today's Meal</h4>

                         <button
                             className="btn btn-outline-success"
                             onClick={() => navigate("/today")}
                         >
                             View Full Plan
                         </button>

                     </div>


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

                    <div className="card shadow-sm p-4 rounded-4 mb-4">

                        {error && (
                            <p className="text-danger mb-3">
                                {error}
                            </p>
                        )}

                        <div className="d-flex justify-content-between align-items-center">

                            <div>
                                <h5 className="mb-1">
                                    {mealPlan
                                        ? "Your AI Meal Plan is Ready 🎉"
                                        : "Create Your Personalized Meal Plan"}
                                </h5>

                                <p className="text-muted mb-0">
                                    {mealPlan
                                        ? "Generate again anytime to get a new plan."
                                        : "Generate a meal plan based on your preferences."}
                                </p>
                            </div>

                            <button
                                className="btn btn-success"
                                onClick={handleGenerateMealPlan}
                                disabled={loading}
                            >
                                {loading
                                    ? "Generating..."
                                    : mealPlan
                                        ? "Generate Again"
                                        : "Generate Meal Plan"}
                            </button>

                        </div>

                    </div>

                </div>




                <div className="col-md-12">

                    <div className="card shadow-sm p-4 rounded-4 h-100">

                    <h4>📅 Weekly Planner</h4>

                    <hr />

                    <p className="text-muted">
                        Plan and manage your meals for the entire week.
                    </p>

                    <button
                        className="btn btn-outline-success"
                        onClick={() => navigate("/weekly")}
                    >
                        View Weekly Plan
                    </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
