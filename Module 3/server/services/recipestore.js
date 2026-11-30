// Business logic and data: no Express here. The data now lives in the SQLite database, and every function sends SQL.
// Module 4 starter: reset(), validate(), update(), and remove() are complete; list(), get(), and create() are yours.
import { rows, run } from "../db.js";

function fromRow(row) {
    if (!row) return null;

 return {
    ...JSON.parse(row.recipe_json),
    favorite: Boolean(row.favorite),
    rating: row.rating,
    notes: row.notes,
  };
}

export function validate(recipe) {
  const problems = [];

  if (!recipe || typeof recipe !== "object" || Array.isArray(recipe)) {
    return ["recipe must be an object"];
  }
  if (typeof recipe.idMeal !== "string" || !recipe.idMeal.trim()) {
    problems.push("idMeal is required");
  }
  if (typeof recipe.strMeal !== "string" || !recipe.strMeal.trim()) {
    problems.push("strMeal is required");
  }
  if ("favorite" in recipe && typeof recipe.favorite !== "boolean") {
    problems.push("favorite must be true or false");
  }
  if (
    "rating" in recipe &&
    recipe.rating !== null &&
    !Number.isInteger(recipe.rating)
  ) {
    problems.push("rating must be a whole number or null");
  }
  if ("notes" in recipe && typeof recipe.notes !== "string") {
    problems.push("notes must be text");
  }

  return problems;
}
// TODO (Core): return every recipe, in order of id, with rows() and a SELECT
export async function list() {
  return await rows("SELECT * FROM Recipe ORDER BY id");
}

// TODO (Core): return the recipe with this id, or null if there is none, with rows() and SELECT ... WHERE id = ?.
// An id like "abc" arrives here as null; "id = NULL" is never true in SQL, so it matches no row.
export async function get(id) {
  const [recipe] = await rows("SELECT * FROM Recipe WHERE id = ?", id);
  return recipe ?? null;
}

// Returns a list of problems; an empty list means the recipe is valid (unchanged from Milestone 2)
export function validate(body) {
  const problems = [];
  if (typeof body?.name !== "string" || body.name.trim() === "") {
    problems.push("name is required");
  }
  if (!CATEGORIES.includes(body?.category)) {
    problems.push(`category must be one of: ${CATEGORIES.join(", ")}`);
  }
  if (!Number.isInteger(body?.minutes) || body.minutes <= 0) {
    problems.push("minutes must be a positive whole number");
  }
  return problems;
}

// TODO (Core): add the recipe and return it, with its new id, with rows() and INSERT ... RETURNING *.
// Please trim the name, as Milestone 2 did.
export async function create({ name, category, minutes }) {
  const [recipe] = await rows(
    "INSERT INTO Recipe (name, category, minutes) VALUES (?, ?, ?) RETURNING *",
    name.trim(), category, minutes);
  return recipe;
}

// update() and remove() are written for you: please read them as examples of rows() and run().

// Changes the recipe and returns it, or returns null if there is no recipe with this id
export async function update(id, { name, category, minutes }) {
  const [recipe] = await rows(
    "UPDATE Recipe SET name = ?, category = ?, minutes = ? WHERE id = ? RETURNING *",
    name.trim(), category, minutes, id);
  return recipe ?? null;
}

// Deletes the recipe and returns true, or returns false if there is no recipe with this id
export async function remove(id) {
  const changed = await run("DELETE FROM Recipe WHERE id = ?", id);
  return changed > 0;
}
