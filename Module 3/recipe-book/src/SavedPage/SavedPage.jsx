import { useEffect, useState } from "react";
import GridCard from "../components/GridCard";
import "../Home/Home.css";
import SavedControls from "./SavedControls";
import "./SavedPage.css";

function SavedPage(){
    const [status, setStatus] = useState("loading");
    const [recipes, setRecipes] = useState([]);

    const load = async () => {
        try {
            const promise = await fetch("/saved-recipes");
            if (!promise.ok) throw new Error(`Request failed with status ${promise.status}`);
            setRecipes(await promise.json());
            setStatus("done");
        } catch (error) {
            console.log(error);
            setStatus("error");
        }
    }

    useEffect(() => { load(); }, []);

    if (status === "loading") return <h2>Loading</h2>;
    if (status === "error") return <h2>Couldn't reach the server. Is it running?</h2>;

    return(
        <main id="main-content">
            <h1><b>Saved Recipes</b></h1>
            {recipes.length === 0
                ? <p className="title">You haven't saved any recipes yet.</p>
                : <div className="card-container">
                      {recipes.map(r => (
                        <div key={r.idMeal}>
                            <GridCard recipe={r} onToggle={load}/>
                            <SavedControls recipe={r}/>
                        </div>
                     ))}
                  </div>}
        </main>
    );
}

export default SavedPage