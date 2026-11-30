# How To Run

## Server

To run the server, run the following commands first:
```
cd "Module 3"
cd server
npm install
```

To start up the database, run the following command:
```
npm run db:reset
```

Lastly to run the server, type:

```
npm start
```

### When the server is running, open a second terminal under server and run:
```
npm test
```


## Client

To run the client, go to the terminal and type:

```
cd "Module 3"
cd recipe-book
npm install
```

To run the site, type:
```
npm run dev
```

## NOTE: To run some of these commands, you will need NodeJS installed on your client with a version of 22.13 or higher

### Data Model Rationale

The recipe data that's stored is taken from the online database MealDB. MealDB is "An open, crowd-sourced database of recipes from around the world." However, not everything is gotten from this database. The user’s favorite recipes, ratings, and notes are not gathered from the database and thus have to be gathered from the user. To save the recipes, we create the table SavedRecipe, with the primary key being idMeal instead of an auto-incrementing id. This allows for recipes to have individual recipe id’s and prevents duplicates.

For trade-offs, it’s split by the type of data collected. For the data collected from `MealDB’s online database`, it’s best to use schema flexibility rather than having set columns because we’re unable to edit the data in that database. This comes with advantages and disadvantages. One advantage is that if MealDB changes any information, the schema won't break and the saved recipes will continue to load. One disadvantage is that SQL isn’t able to directly check what information is stored in the database. For example, a query such as “recipes with broccoli” wouldn’t work since there are no constraints. For the data collected for the `SavedRecipe table`, it’s best to use referential integrity so we can use constraints to push out any bad or invalid data. This also comes with advantages and disadvantages. One advantage is that these constraints will push out any bad data, as listed above, such as “favorite = I’m not sure” or “rating = seven”. One disadvantage is that if you were to add a new column to this table, you would have to change the schema.