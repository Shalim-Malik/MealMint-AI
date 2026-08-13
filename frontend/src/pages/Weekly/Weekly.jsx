import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const DayCard = ({ day, mealPlan }) => {

    return (
        <div className="card shadow-sm p-4 rounded-4 h-100">

            <h4 className="text-success fw-bold mb-3">
                {day}
            </h4>

            <hr />

            <div className="mb-3">
                <small className="text-muted">🌅 Breakfast</small>
                <h6 className="mb-0">
                    {mealPlan.breakfast}
                </h6>
            </div>

            <div className="mb-3">
                <small className="text-muted">☀️ Lunch</small>
                <h6 className="mb-0">
                    {mealPlan.lunch}
                </h6>
            </div>

            <div className="mb-3">
                <small className="text-muted">🍎 Snack</small>
                <h6 className="mb-0">
                    {mealPlan.snack}
                </h6>
            </div>

            <div>
                <small className="text-muted">🌙 Dinner</small>
                <h6 className="mb-0">
                    {mealPlan.dinner}
                </h6>
            </div>

        </div>
    );
};


function Weekly() {

    const [mealPlans, setMealPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadWeeklyMealPlans = async () => {

            try {

                const response = await api.get(
                    "/api/meal-plans/weekly"
                );

                setMealPlans(response.data);

            } catch (error) {

                console.error(
                    "Failed to load weekly meal plans:",
                    error
                );

                setError(
                    "Unable to load your weekly meal plan."
                );

            } finally {

                setLoading(false);

            }
        };

        loadWeeklyMealPlans();

    }, []);


    if (loading) {

        return (
            <div className="container py-5 text-center">

                <h4>
                    Loading your weekly meal plan...
                </h4>

            </div>
        );
    }


    if (error) {

        return (
            <div className="container py-5 text-center">

                <h4 className="text-danger">
                    {error}
                </h4>

            </div>
        );
    }


    if (mealPlans.length === 0) {

        return (
            <div className="container py-5 text-center">

                <h4>
                    📅 No Weekly Meal Plan
                </h4>

                <p className="text-muted">
                    Generate a meal plan first to see your weekly plan.
                </p>

            </div>
        );
    }


    return (

        <div className="container py-5">

            <div className="text-center mb-5">

                <h1 className="fw-bold">
                    📅 Weekly Meal Planner
                </h1>

                <p className="text-muted">
                    Your personalized meals for the week
                </p>

            </div>


            <div className="row g-4">

                {mealPlans.map((mealPlan, index) => (

                    <div
                        className="col-lg-6"
                        key={mealPlan.id || index}
                    >

                        <DayCard
                            day={`Day ${index + 1}`}
                            mealPlan={mealPlan}
                        />

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Weekly;