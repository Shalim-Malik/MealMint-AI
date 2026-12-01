import { useState } from "react";
import { generateRecipeFromImage } from "../../services/imageRecipeService";

function ImageRecipe() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const chooseImage = (event) => {
        const file = event.target.files?.[0];
        setImage(file || null);
        setRecipe(null);
        setError("");
        setPreview(file ? URL.createObjectURL(file) : "");
    };

    const submit = async (event) => {
        event.preventDefault();
        if (!image) return setError("Choose a food photo first.");
        try {
            setLoading(true);
            setError("");
            setRecipe(await generateRecipeFromImage(image));
        } catch (requestError) {
            setError(requestError.response?.data?.message || "We couldn't generate a recipe from that image. Please try another photo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container py-5 image-recipe-page">
            <div className="text-center mx-auto mb-5 image-recipe-heading">
                <span className="section-kicker">PHOTO RECIPE</span>
                <h1 className="fw-bold mt-2">Turn a food photo into a recipe</h1>
                <p className="text-muted">Upload a clear picture of a dish and MealMate will suggest its ingredients and cooking steps.</p>
            </div>
            <div className="row justify-content-center g-4">
                <div className="col-lg-5">
                    <form className="card shadow-sm border-0 rounded-4 p-4 h-100" onSubmit={submit}>
                        <label className="image-dropzone mb-3" htmlFor="food-image">
                            {preview ? <img src={preview} alt="Selected food" /> : <><span>📷</span><strong>Add a food photo</strong><small>JPG, PNG, or WEBP</small></>}
                        </label>
                        <input id="food-image" className="form-control mb-3" type="file" accept="image/*" onChange={chooseImage} />
                        {error && <p className="text-danger small">{error}</p>}
                        <button className="btn btn-success w-100" disabled={loading}>{loading ? "Reading your photo…" : "Generate recipe"}</button>
                    </form>
                </div>
                <div className="col-lg-6">
                    <section className="card shadow-sm border-0 rounded-4 p-4 h-100">
                        {!recipe ? <div className="recipe-empty"><span>🍲</span><h2>Your recipe will appear here</h2><p>For best results, use one well-lit photo with the dish clearly visible.</p></div> : <>
                            <h2 className="fw-bold">{recipe.title}</h2>
                            {recipe.note && <p className="text-muted small">{recipe.note}</p>}
                            <hr />
                            <h5>Ingredients</h5><ul>{recipe.ingredients?.map((item, index) => <li key={index}>{item}</li>)}</ul>
                            <h5 className="mt-4">Instructions</h5><ol>{recipe.instructions?.map((step, index) => <li key={index}>{step}</li>)}</ol>
                        </>}
                    </section>
                </div>
            </div>
        </main>
    );
}

export default ImageRecipe;
