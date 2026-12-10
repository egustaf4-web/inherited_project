This repo contains all our work for our initial full-stack web application for CS3050 web programming course at FSU. Our end goal is to make a full stack web application. As of 9/24/2026 authors are Douglas Mata Sanchez and Kevin Borges.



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

---

### 1. System Architecture Overview

Browser - React app (Home, Random, Saved, Recipe pages)
   | /saved-recipes, /save-recipe            | search / lookup / random
   ▼                                         ▼
Express API                             TheMealDB (public API database)
   app.js -> routes/recipe.js -> services/recipeStore.js -> db.js
   |
   ▼
   SQLite - table SavedRecipe
   
Better version since preview doesn't show it well:
   ![System Architecture Overview](image.png)
   ![System Architecture Data Model](data-model.png)

### 2. Technology Selections with Justifications

The React front end and Express API were originally built by the previous group (Douglas and Kevin). We inherited the project after this development.

- **React + Vite:** We kept this the same because the headers, the search bar, and the recipe cards were easy to use and didn't need changing.
- **React Router:** The page originally had the pages of Home, Random, and Recipe. We added the Saved Recipe page as we needed somewhere to view the data being stored in the SQLite database.
- **Express API:** The code was hard to understand at first but changing the API wasn't needed. Everything on the website apart from the search bar worked perfectly fine.
- **TheMealDB:** Online database that holds all the recipes so we don't have to write any by hand.
- **SQLite:** We used SQLite instead of Prisma for this project because during the lab for this module, we used mostly SQLite so we went with what we were most familair with. SQLite and its data table creation is easy enough to understand.

### 3. Security Design Decisions

- **Input validation:** `validateNew` and `validateChanges` check to make sure the data and the variables `favorite`, `rating`, and `notes` can only be changed
- **Database `CHECK` contraints:** The `CHECK` constraint makes sure that `favorite`, `rating`, and `notes` don't store any bad data, such as a rating of 7 stars.
- **No user login:** We made the choice to not have any user login because we wouldn't have any time to ensure proper security measures for storing user login information.
- **Error handling messages:** When an error occurs, the user will get a generic error message  instead of something that would reveal the internal code.

### 4. Testing-Strategy Rationale

The test that is currently implemented is the test of the API. The test sends a GET request to /saved-recipes to check for a 200 response. If it doesn't receive a 200, the test fails. It is important to test the API because if it would ensure that catch any defects/problems early before the user sees it.

### 5. Known Limitations and Trade-Offs

- Since there are no user accounts, if anyone wants to save a recipe, everyone will have that saved recipe and favorite, rating, and notes for that recipe
- The web application depends on if TheMealDB is online and working. If it isn't, only the SQLite database will be online.

### 6. Lessons Learned

With this project, we learned how to connect a React front end to a RESTful Express API backend, how to implement an SQLite database, how to style a website front end with HTTP and CSS, and how GitHub works and the Git workflow.

---

## Below this line is the older README reflection work of Douglas and Kevin

### **HTML**:

For the early stages of the application, we are employing a relatively simple design. The body contains a header labeled “Cards,” and a div with the id “card-container” to maintain all of our cards. This div allowed us to adjust how all of our cards were aligned next to each other. This also allowed us to essentially copy and paste our card divs and test out how they fill in when we get more cards, which is good to have for the longevity of the project.

### **FLEXBOX and GRID**:

In regard to the CSS, it was hard to decide how we would initially organize the cards. Ultimately, we used Flexbox to create a flow for all the cards we created. The cards flow horizontally, from left to right, and will also wrap around the screen, which allows for many more cards to be added as the screen grows. As the screen becomes smaller, The card take up less amount of space and are organized within a column. We used flexbox for the elements within each card as wanted to make sure they stayed relatively uniform in design as the width changes, as well as the cards within a container div. We used grid for the layout of the entire body. For right now it's not doing much, but eventually once mroe things are added, it will help keep element on the page organized an a more macro level. 

### **MEDIA QUERIES**:

Media Queries were used to allow the cards to change size when viewed on smaller devices. On devices with a screen size of up to 480px, the Flexbox will be viewed in a column view, with the Flexbox only containing one item per row. The same was done with screens between 481px and 768px, with the only difference being the size of the text and images. This allows for the one item to be much more visible than if it were kept as many smaller items per row. At a desktop minimum width of 769px, font increases, images shrink to 40% width, and flexible width is applied depedning on the total width of the screen. 

### **JAVASCRIPT OVERVIEW**:

Our JavaScript currently works by using the ARIA attributes to locate the corct menu based on the button that was pressed. Clicking the more info button will cause it to close, and opening a new card will cause the previous one to close as well. We upload all the appropriate information for each recipe to the data, and then the information is pulled once the button is clicked and displayed for each card from the data category. Eventually, this will be useful once we connect this to an API so that information for hundreds of recipes will be automatically uploaded depending on the recipe the user wants more information about rather than directly writing on each card.

### **CHALLENGES**:

- Writing the JavaScript was one of the challenges for this project, as the people working on it had little to no experience writing it before. One goal would be to become more proficient in it as the webpage grows. 
- We may potentially look at updating our layout soon as we add more recipe cards to the webpage. If we do, it will be interesting to see how our layout will change given that the code is only set for 3 cards. We may figure out a way to dynamically add cards based on recipes we want for that specific size of the screen.