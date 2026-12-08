# API Contract

## Recipe object:

### From MealDB

| Field                 | Type   |
| --------------------- | ------ |
| idMeal                | string |
| strMeal               | string |
| strCategory           | string |
| strArea               | string |
| strMealThumb          | string |
| strInstructions       | string |
| strIngredient(number) | string |
| strMeasure(number)    | string |

### From SavedRecipe Table

| Field    | Type            | Default        | Rules           |
| -------- | --------------- | -------------- | --------------- |
| favorite | boolean         | false          | true or false   |
| rating   | integer or null | null           | 1 to 5, or null |
| notes    | string          | "No notes yet" | any text        |

## Errors

| Code              | Status | When                                        |
| ----------------- | ------ | ------------------------------------------- |
| BAD_JSON          | 400    | The body isn't valid JSON                   |
| VALIDATION_FAILED | 400    | A field is missing or is the wrong type     |
| NOT_FOUND         | 404    | No recipe found with matching id            |
| ALREADY_SAVED     | 409    | The recipe is already saved to the database |
| MEALDB_DOWN       | 502    | MealDB's database is down                   |
| SERVER_ERROR      | 500    | Any other error                             |

## GET /saved-recipes

Returns saved recipes from dev.db

- **URL Params**  
  None
- **Data Params**  
  None
- **Headers**  
  Content-Type: application/json
- **Success Response:**
    - **Code:** 200  
      **Content:** `
[
  {<recipe_object>},
  {<recipe_object>},
  {<recipe_object>}
]`

    - Returns [] if nothing is saved

## GET /recipes/:name

Returns data for a specific recipe searched by name.

- **URL Params**  
  _Required:_ `name=[string]`
- **Data Params**  
  None
- **Headers**  
  Content-Type: application/json
- **Success Response:**
    - **Code:** 200  
      **Content:** `
  { "meals": [ {<recipe>} ] }`  
       else: null
- **Error Response:**
    - **Code:** 502, `MEALDB_DOWN`
        - **OR**
    - **Code:** 500, `SERVER_ERROR`

## GET /saved-recipes/:id

- **URL Params**  
  _Required:_ `id=[string]`
- **Data Params**  
  None
- **Success Response:**
    - **Code:** 200  
      **Content:** `{<recipe_object>}`
- **Error Response:**
    - **Code:** 404, `NOT_FOUND`

## POST /save-recipe

Adds/saves recipe data to dev.db

- **URL Params**  
  None
- **Data Params**  
  _Required:_ idMeal, strMeal
- **Headers**  
  Content-Type: application/json
- **Success Response:**
    - **Code:** 201  
      **Content:** `{<recipe_object>}`
- **Error Response:**
    - **Code:** 400, `VALIDATION_FAILED`
    - **Code:** 409, `ALREADY_SAVED`

## DELETE /saved-recipes/:id

Deletes a recipe specifed by id from dev.db

- **URL Params**  
  _Required:_ `id=[string]`
- **Data Params**  
  None
- **Headers**  
  Content-Type: application/json
- **Success Response:**
    - **Code:** 204, no body
- **Error Response:**
    - **Code:** 404, `NOT_FOUND`

## PUT /saved-recipes/:id

Updates editable parameters on saved recipes stored in dev.db

- **URL Params**  
  _Required:_ `id=[string]`
- **Data Params**  
   _Optional:_
  {
  favorite: boolean,
  rating: integer,
  notes: string
  }
- **Headers**  
  Content-Type: application/json
- **Success Response:**
    - **Code:** 200  
      **Content:** `{<recipe_object>}`
- **Error Response:**
    - **Code:** 400, `BAD_JSON`
    - **Code:** 400, `VALIDATION_FAILED`
    - **Code:** 404, `NOT_FOUND`
