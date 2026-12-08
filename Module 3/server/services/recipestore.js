import fs from "node:fs";
import {rows, run} from "../db.js";

function fromRow(row) {
  if (!row) return null;
  return {
    ...JSON.parse(row.recipe_json),
    idMeal: row.idMeal,
    strMeal: row.strMeal,
    favorite: row.favorite === 1,
    rating: row.rating,
    notes: row.notes,
  };
}

// POST
export function validateNew(recipe) {
  if (!recipe || typeof recipe !== "object" || Array.isArray(recipe)) return ["recipe must be an object"];
  const problems = [];
  if (typeof recipe.idMeal !== "string" || !recipe.idMeal.trim()) problems.push("idMeal is required");
  if (typeof recipe.strMeal !== "string" || !recipe.strMeal.trim()) problems.push("strMeal is required");
  return problems.concat(validateChanges(recipe, {partOfNew: true}));
}

// PUT
export function validateChanges(body, {partOfNew = false} = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return ["body must be an object"];
  const problems = [];
  if (!partOfNew) {
    const extra = Object.keys(body).filter(k => !["favorite", "rating", "notes"].includes(k));
    if (extra.length) problems.push(`only favorite, rating, notes can be updated (got ${extra.join(", ")})`);
  }
  if ("favorite" in body && typeof body.favorite !== "boolean") problems.push("favorite must be true or false");
  if ("rating" in body && body.rating !== null && !(Number.isInteger(body.rating) && body.rating >= 1 && body.rating <= 5)) {
    problems.push("rating must be a whole number from 1 to 5, or null");
  }
  if ("notes" in body && typeof body.notes !== "string") problems.push("notes must be text");
  return problems;
}

export async function list() {
  return (await rows("SELECT * FROM SavedRecipe ORDER BY saved_at, idMeal")).map(fromRow);
}

export async function get(idMeal) {
  const [row] = await rows("SELECT * FROM SavedRecipe WHERE idMeal = ?", idMeal);
  return fromRow(row);
}

// Returns the saved recipe, or null if it was already saved
export async function create(recipe) {
  const {favorite = false, rating = null, notes = "No notes yet", ...mealDb} = recipe;
  const [row] = await rows(
    `INSERT INTO SavedRecipe (idMeal, strMeal, recipe_json, favorite, rating, notes)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (idMeal) DO NOTHING
     RETURNING *`,
    recipe.idMeal, recipe.strMeal.trim(), JSON.stringify(mealDb), favorite ? 1 : 0, rating, notes);
  return fromRow(row);
}

// Partial update: fields left out of the body keep their current values
export async function update(idMeal, changes) {
  const current = await get(idMeal);
  if (!current) return null;
  const next = { ...current, ...changes };
  const [row] = await rows(
    "UPDATE SavedRecipe SET favorite = ?, rating = ?, notes = ? WHERE idMeal = ? RETURNING *",
    next.favorite ? 1 : 0, next.rating, next.notes, idMeal);
  return fromRow(row);
}

export async function remove(idMeal) {
  return (await run("DELETE FROM SavedRecipe WHERE idMeal = ?", idMeal)) > 0;
}

// Used by npm run db:reset: seed the tables from the old JSON file
export async function reset() {
  const samples = JSON.parse(fs.readFileSync(new URL("../saved-recipes.json", import.meta.url), "utf8"));
  for (const recipe of samples) await create(recipe);
}