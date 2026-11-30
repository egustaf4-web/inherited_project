import { Router } from "express";
import * as store from "../services/recipestore.js";

const router = Router();
const notFound = id => ({ error: { code: "NOT_FOUND", message: `No saved recipe with id ${id}` } });
const invalid = details => ({ error: { code: "VALIDATION_FAILED", message: "The recipe is not valid", details } });

// READ all  (returns [] when empty, so the frontend's .some() works)
router.get("/saved-recipes", async (req, res) => {
  res.json(await store.list());
});

// READ one
router.get("/saved-recipes/:id", async (req, res) => {
  const recipe = await store.get(req.params.id);
  if (!recipe) return res.status(404).json(notFound(req.params.id));
  res.json(recipe);
});

// CREATE
router.post("/save-recipe", async (req, res) => {
  const problems = store.validateNew(req.body);
  if (problems.length) return res.status(400).json(invalid(problems));
  const saved = await store.create(req.body);
  if (!saved) return res.status(409).json({ error: { code: "ALREADY_SAVED", message: "That recipe is already saved" } });
  res.status(201).json(saved);
});

// UPDATE
router.put("/saved-recipes/:id", async (req, res) => {
  const problems = store.validateChanges(req.body);
  if (problems.length) return res.status(400).json(invalid(problems));
  const updated = await store.update(req.params.id, req.body);
  if (!updated) return res.status(404).json(notFound(req.params.id));
  res.json(updated);
});

// DELETE
router.delete("/saved-recipes/:id", async (req, res) => {
  if (!(await store.remove(req.params.id))) return res.status(404).json(notFound(req.params.id));
  res.status(204).end();
});

// Not CRUD on your data: a pass-through to the outside MealDB API (moved from server.js)
router.get("/recipes/:name", async (req, res) => {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(req.params.name)}`);
  if (!response.ok) return res.status(502).json({ error: { code: "MEALDB_DOWN", message: "MealDB API unavailable" } });
  res.json(await response.json());
});

export default router;