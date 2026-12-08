import { useState } from "react";
import { updateOnServer } from "../Home/helpers/connect_to_server";

function SavedControls({recipe}){
    const [favorite, setFavorite] = useState(recipe.favorite);
    const [rating, setRating] = useState(recipe.rating);
    const [notes, setNotes] = useState(recipe.notes === "No notes yet" ? "" : recipe.notes);
    const [noteStatus, setNoteStatus] = useState("");

    const toggleFavorite = async () => {
        const updated = await updateOnServer(recipe.idMeal, { favorite: !favorite });
        if (updated) setFavorite(updated.favorite);
    }

    // Clicking the current rating again clears it
    const changeRating = async (stars) => {
        const newRating = stars === rating ? null : stars;
        const updated = await updateOnServer(recipe.idMeal, { rating: newRating });
        if (updated) setRating(updated.rating);
    }

    const saveNotes = async () => {
        const updated = await updateOnServer(recipe.idMeal, { notes });
        setNoteStatus(updated ? "Saved!" : "Couldn't save");
        setTimeout(() => setNoteStatus(""), 2000);
    }

    return(
        <div className="saved-controls">
            <button type="button" className="favorite-button" onClick={toggleFavorite}
                    aria-label={favorite ? "Remove from favorites" : "Add to favorites"}>
                {favorite ? "♥ Favorite" : "♡ Favorite"}
            </button>

            <div className="star-rating">
                {[1, 2, 3, 4, 5].map(n => (
                    <button key={n} type="button" onClick={() => changeRating(n)}
                            aria-label={`${n} star${n > 1 ? "s" : ""}`}>
                        {rating && n <= rating ? "★" : "☆"}
                    </button>
                ))}
            </div>

            <textarea className="notes-box" rows={3} placeholder="Add notes..."
                      value={notes} onChange={(e) => setNotes(e.target.value)}/>
            <button type="button" className="save-notes-button" onClick={saveNotes}>Save notes</button>
            <span className="note-status">{noteStatus}</span>
        </div>
    );
}

export default SavedControls