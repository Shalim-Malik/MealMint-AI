import { useEffect, useState } from "react";
import { getTodayMealPlan } from "../../services/mealPlanService";

const MealCard = ({ title, meal }) => {

    const [showDetails, setShowDetails] = useState(false);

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

            <button
                className="btn btn-outline-success"
                onClick={() => setShowDetails(!showDetails)}
            >
                {showDetails ? "Hide Details" : "View Details"}
            </button>

            {showDetails && (
                <div className="mt-4">

                    <div className="mt-4">

                        <strong>Ingredients:</strong>

                        <div className="mt-2">
                            {meal.ingredients
                                .split(",")
                                .map((ingredient, index) => (
                                    <div
                                        key={index}
                                        className="d-flex justify-content-between align-items-center border-bottom py-2"
                                    >
                                        <span>{ingredient.trim()}</span>

                                        <button
                                            className="btn btn-sm btn-outline-success"
                                            title={`Buy ${ingredient.trim()}`}
                                            onClick={() => {
                                                // purchase/search functionality later
                                                console.log("Buy:", ingredient.trim());
                                            }}
                                        >
                                            🛒
                                        </button>
                                    </div>
                                ))}
                        </div>

                    </div>

                    <p>
                        <strong>Recipe:</strong><br />
                        {meal.recipe}
                    </p>

                </div>
            )}

        </div>
    );
};


function Today() {

    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadTodayMealPlan = async () => {

            try {

                const data = await getTodayMealPlan();

                setMealPlan(data);

            } catch (error) {

                console.error(error);
                setError(error.response?.data?.message || "No meal plan found for today.");

            } finally {

                setLoading(false);

            }

        };

        loadTodayMealPlan();

    }, []);


    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h4>Loading today's meal plan...</h4>
            </div>
        );
    }


    if (error) {
        return (
            <div className="container py-5 text-center">

                <h4 className="text-danger">
                    {error}
                </h4>

                <p className="text-muted">
                    Generate a meal plan from the Dashboard first.
                </p>

            </div>
        );
    }


    return (

        <div className="container py-5">

            <div className="text-center mb-5">

                <h1 className="fw-bold">
                    🍽️ Today's Meal Plan
                </h1>

                <p className="text-muted">
                    Your personalized meals for today
                </p>

            </div>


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

        </div>

    );
}

export default Today;
