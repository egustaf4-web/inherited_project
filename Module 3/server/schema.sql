
DROP TABLE IF EXISTS Recipe;



CREATE TABLE IF NOT EXISTS SavedRecipe (
  idMeal      INTEGER PRIMARY KEY,
  recipe_json     TEXT    NOT NULL,
  favorite  TEXT    NOT NULL CHECK (favorite IN ('true', 'false')),
  rating  INTEGER,
  notes TEXT Not NULL DEFAULT 'No notes yet'
);