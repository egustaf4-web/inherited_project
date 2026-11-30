
DROP TABLE IF EXISTS Recipe;
DROP TABLE IF EXISTS SavedRecipe;



CREATE TABLE IF NOT EXISTS SavedRecipe (
  idMeal      TEXT     PRIMARY KEY,
  strMeal     TEXT     NOT NULL,
  recipe_json TEXT     NOT NULL,
  favorite    INTEGER  NOT NULL DEFAULT 0 CHECK (favorite IN (0, 1)),
  rating      INTEGER  CHECK (rating BETWEEN 1 AND 5),
  notes       TEXT     NOT NULL DEFAULT 'No notes yet',
  saved_at    TEXT     NOT NULL DEFAULT CURRENT_TIMESTAMP
);