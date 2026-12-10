# 2026-09-30: Day 2 Workshop:

**Present:** Kevin Borges, Douglas Mata Sanchez

**Scribe:** Kevin Borges

**Standup:** 
- Kevin: Right now with just an html fild, I am just wondering how large in scale we are going to make our project, and what the assignment 
requires for us to do. My biggest blocker is not knowing how to properly work with a partner on a program, since I've only worked by myself 
for just about all of my projects. I know that it's an important skill to have, and I can't wait to improve on it in ways that will help me 
past this class. 
- Douglas: I felt content about the work we got accomplished today. We managed to accomplish all requirements of the assignment within the 
given class time. And I think we’re in a good place to continue with the project next week. The biggest blocker was getting used to a new work 
format that we hadn’t really utilized before. It was a little strange to kind of document everything as we did and work in a scribe-driver 
team, however, I think we’ll get used to it.

**Plan**:
* **Goals for today:** Our goal is to complete Assignment 1, following what is asked, which includes creating an html file with our project 
goal, creating an http-analysis log where we analyze http headings and codes, and lastly, learn how to commit, push, pull and create new 
branches using git. 

**Build**:
* **Shipped:** 
 We were able to complete assignment 1, which consisted of an html file, a markdown file with http information regarding the Fitchburg State 
University landing site, and lastly the first of many teamlogs chronicling everything that was done throughout the day. This was all done 
while using git for version control, ensuring that every feature that was added was done so in their relevant branches, finally merging once 
everything was cleared.

**Review**:
* **Reviewed:**
The reviewer was asked to look at the times that http requests were recieved and sent out, along with what the error codes that were obtained 
were about. The reviewer looked at the http codes and headers, analyzing what each one meant and how it was used to contact the client and 
server.
* **Integration check:**
The completed work was successfully merged into the main branch, with assurance from both members of the group that the merged files were 
functional and correct.
* **Clean-clone check:**
If running from README.md, we wouldn't be able to run it solely off of the instructions contained within. As the project gets more complex, we 
will likely need to include instructions as to how to work the repository, though for now it's fairly straight-forward to understand how to 
open the single html file.


**Handoff package:** 
* To use the program, you will need to open the html file within a browser.
* Nothing needs to be done before the next meeting; Everything was completed within this single meeting.\





# 2026-10-01: Day 2 Workshop:
* **Present:** Douglas Mata Sanchez, Kevin Borges
* **Scribe:** Douglas

* **Standup**
  - Douglas: Found images to upload for each card, designed basic layout and UI for of the website. I had trouble getting connecting to github because last time we worked from Kevin's machine that was already connected. We did eventually hash it out so that both can update the repository from vscode. 
  - Kevin: Created basic HTML and CSS to to build the foundation of the project. He had trouble understanding how divs wrap around each other and how to make them work as intended. Even though we were able to iron out issues, some problems were not not resolved and will be carried over into the next session, mentioned in the review section. 
  - We worked on the final product together since there was not really individual components that need to be worked on for this day, and we were still kind of finding our footing for the project.  
* **Plan**
  - *Goals for today:* (1) Create a design and layout for the UI or appearance of the website. (2) Figure out exactly what information and images we want to display on each recipe card. (3) Get a good base for the website so that we are in a good place to finish the module for next week. Merge to the develop branch. 
* **Build**
  - *Shipped:* goals 1 and 3 shipped. Goal 2 still needs some work. 
* **Review**
  - We we're not sure if the intention of the assignment was just to play with HTML to display any cards we wanted or if we should have been actively thinking about how to incorporate the cards into our project. We chose the latter, incorporating recipe cards to use as links that will eventually bring you to information about that recipe in later stages of development. Each card will display an image of the recipe, the recipe title, and a brief text description. Enough CSS has been incorporated so that it looks presentable though it is by no means finalized. 

  - Our project at the end of the day displayed 3 responsive cards within a div container. We had trouble fitting each card to the div container heightwise so that each card would be the same size regardless of the content within the container div. It needs to be fixed so that each container will be the same height. Widthwise it seems to be working as expected.  

* **Handoff package:** 
  - **Stopping point in the project:** Displayed 3 cards, each with an image, recipe title, and description. 
  
  - Pushed HTML and CSS files to develop branch. For now, our images are also stored locally in an images folder that was also uploaded, however, we will likely reference these pages from some database or api in the future via link rather than retrieving locally. 

  - No commitments before the next day 2. Even though, we didn't meet all our goals, we will likely be able to resolve the card-height bug, add javascript functionality, and finalize our CSS for the cards in our next day-2 meeting.  





  # 2026-10-08: Day 2 Workshop:
* **Present:** Kevin Borges, Douglas Mata Sanchez
* **Scribe:** Kevin

* **Standup**
  - Kevin: So far we have a good base for the cards, though we probably should add some functionality to the cards, so that the webpage is interactive. Perhaps we could have an expand tab, that gives more details to the recipe. We also should make the webpage dynamic, so the cards fit neatly within smaller screens.
  - Douglas: One small issue that we should address is the height of the cards, as some of them are taller than others. We also must add some functionality to the card to not make the page so static. As of now, we are currently splitting the cards with margins instead of gaps, which should also be addressed.
  
* **Plan**
  - *Goals for today:* Douglas will focus on the Javascript side of the code, figuring out how to add dynamic features that will be utilized by the user. Kevin will focus on adjusting the CSS; making sure that the website flows well with different screen sizes.
* **Build**
  - *Shipped:* We successfully restyled the CSS to make it look more clean, whilst adding some compatibility with bigger and smaller screens. Each card also got a "Read More" section, where you can see more details on the website, with the card expanding to show more info.
* **Review**
  - Created a new Branch "CSS-Styling" which will be mostly used to adjust these CSS changes. They will be unmerged until it is confirmed that the style is finalized, and that there is no visual bugs with the stylesheet.

  - Created a button within every card div that expands the height to allow for more contents underneath it. This is a great introduction integrating JavaScript into our page, and will end up going into "features" for the time being, with the "CSS-Styling" likely to be merged with it soon to finalize styling the buttons.

  - Our project at the end of the day still displayed 3 responsive cards within a div container.Heightwise, the cards are still not the same size, which will nee to be adjusted at some point going forward. The width works as expected though, with the width expanding up to 20rem of of the screen.

* **Handoff package:** 
  - **Stopping point in the project:** Displayed 3 updated cards, each with an image, recipe title, and description along with a button to see recipe information. 
  
  - There was no "READ-ME.md" created yet, though the code is fairly simple still as opening the project is as easy as running a live server on the relevant HTML file. A "READ-ME.md" file though will likely be included soon, to ensure we can keep track of everything, as well as anyone else who picks up this project.


# 2026-10-15: Day 2 Workshop:
* **Present:** Douglas Mata, Kevin Borges
* **Scribe:** Douglas
* **Standup**
  - **Douglas:** Javascript functionality completed prior to our meeting this week and merged onto our project with no conflicts or errors. We are ready to submit assignment 2 and should be ready today to fully finish the requirements for the capstone checkpoint by Sunday. Though, it was not agreed on prior to development, a design choice I made was for each "additional info" card to open once at a time, so opening a new card will cause the previous one to close. Kevin agreed with the choice.  
  - **Kevin:** CSS is mostly finished, I'm hoping to add layout that changes based on the width of the screen which is the last component to complete to meet the requirements for submission on Sunday. 
* **Plan**
    
    **Goals for today:**
  1. Update the layout so that the card display will change based on the size of the screen.  
  2. As mentioned previously, update the READme file so that it's closer to the actual layout and functionality of our project. 
  3. Begin a joined technical report for each aspect of our project as we are reaching the end of module 2. 
* **Build**
  - **Shipped:** All 3 goals.
* **Review**
  - Added dynamic layout based on screen size, including a column-based layout for mobile users. 
  -Technical report has been uploaded to READme, as well as the team log which was not previously included on the github this will be an integral part of our development process for when its picked up by the next team. 
  -All Module 2 Project: milestone 1 requirements and the Module 2 assignment requirements are complete.
* **Handoff package:** 
  - **Commitments before next Day 2:**  
  - We realized that the text on the buttons should be updated once a more info menu is open so that the user knows that when they click the button a second time, it will be closed. Douglas will update that for next week.  
  - Otherwise, no commitments, waiting for next part of project in module 3. 


  # 2026-10-22: Day 2 Workshop:
* **Present:** Kevin Borges, Douglas Mata
* **Scribe:** Kevin Borges
* **Standup**
  - **Douglas:** We're currently in a good place, we're looking forward to working on a new thing (specifically express servers.) My Goal is to understand how it works, and then get some "elementary code" to run to grasp the basics. Once I understand how it works, I will try to implement this into the website. We are also going to look into an API we can use to
  - **Kevin:** I am excited to dig into React Native and get some more practice in working with React. I think where we left off in module 2 was somewhat lackluster, and I am hoping to personally make this website more distinct with more advanced UI and functionality.
* **Plan**
  1. Find an API for the recipes to connect to the Express server
  2. Build the Express server with basic logic to gain a basic understanding of the server.
  3. Begin the transfer of all the HTML and CSS over to a react framework.
* **Build** 
  **Shipped:**
  - Transfered HTML and CSS to React Vite.
  - Linked up api to the server to see the responses from the server-side.
* **Review**
  - The HTML and CSS was successfully transferred over in a matter of minutes to new React framework we are using. This being said, the javascript doesn't work as intended now, and WILL need to be altered, likely before more changes are made to the cards. 
  - The server-side of the project has been started, allowing us to start connecting to the api which in turn gets us well into the server-side logic.
* **Handoff package:**
  - Nothing has been started on the handoff package just yet, we are waiting for more progress to be done to get a better idea of what will become of the project.  
* **Commitments before next Day 2:**
  - Get JavaScript to work again within code.
  - Make the Cards their own component.
  - Link up the server to the web page, allowing for communications between the front-end and back-end. 


## 2026-10-29: Day 2 Workshop:
* **Present:** Kevin Borges, Douglas Mata
* **Scribe:** Douglas Mata
* **Standup**
  - **Douglas:** I played around some more with the API, however, I have not been successful in actually linking it to the website yet. Hopefully, I will be able to establish a connection between my express server the api and the website by the end of the work session. 
  - **Kevin:** I was able to get information fed into the cards from a JSON file that we will use to feed information to the website using API. Images are not working yet, hopefully by the end of this session that will work. Our eventual end goal in terms of functionality is that adding a new recipe to the webpage is as easy as just adding information about a recipe to the JSON file and then a card will be generated with that recipe information. I was also able to create a mapping function to facilitate this, hopefully this format will allow us to implement a searching fucntion in the future. 

* **Plan**
  1. Get images working. Right now we assume it is because there is not an established file path and we have to upload the iamges to the server some other way directly as opposed to getting it from directly from a folder. 
  2. Establish a connection between express server and api.
  3. Establish a connection between express server and website and have all 3 compoents communicating. 

* **Build** 
  **Shipped:** 1 and 3

* **Review**
    - We were able to import images into the website by putting them into a public folder accessing them that way. We previously had them in the sources folder which we believe makes them compile them differently. Once we put them in the pubic folder we are able to access them directly. 
    - We got a server working and fed our html, css, and js into the server. We have yet to connect the API to it. 

* **Handoff package:**
    - **Stopping point:** As of right now we both essentially have our individual components fully functional. We still need to actually merge them to get them both working. 

* **Commitments before next Day 2:**
    - We have been moving a little slowly in this project. We are both committed to coming together an extra day before Thursday to merge them and get them working so we are at a better place for next Thursday. 
    - To do this we both need to have our pieces fully functional before that next early session. 
    - I will also begin work on the API contract once the API is connected to the server. Most of the work on this is expected to be completed next Thursday.


## 2026-10-29: Day 2 Workshop:
* **Present:** Kevin Borges, Douglas Mata
* **Scribe:** Kevin Borges
* **Standup**
  - **Douglas:** I got server to run with a basic GET command, and now I am working on getting the rest of the CRUD commands to work out. I made the style for the recipe landing page and the css for it as well. I am hoping to be able to merge everything together with Kevin today, and it will all work nicely. 
  - **Kevin:** I was able to get the search bar to work and perform a function when typed, though I plan on adding more functionality to it on a later date. For now, I want to add a Nav Bar so that we can start working on different pages and start getting the server commands to work. 

* **Plan**
  1. Create a NAV Bar.
  2. Get CRUD commands to work.
  3. Create many different pages.

* **Build** 
  **Shipped:** 3 and 3

* **Review**
    - React Router is now fully functional on the webpage. This allows for us to create pages with different assets and easily swap between them at a moments notice.
    - The Navigation Bar was also fully implemented, allowing for the user to switch between three different pages on a whim.
    - We got the server working, with all of the CRUD commands working and writing to a json file.

* **Handoff package:**
    - **Stopping point:** Right now, we got React Router to work, along with getting the CRUD actions working on the server side. Now we just have to put it all together.

* **Commitments before next Day 2:**
    - Now with the deadline creeping up we must finish up this program **before Sunday.** The Front-end still has to connect with the API, and it has to be able to do all CRUD actions with the recipes.
    - There will also need to be some sort of third page added, since we *do* have three, though at the moment one of them is a copy of the other one, which means that they need to be adjusted to be different enough.


## 2026-11-19: Day 2 Workshop:
* **Present:** Vanshika, Emma

* **Scribe:** Emma

* **Standup**
  - *Vanshika:* Understanding inherited project.
  - *Emma:* Understanding inherited project.

* **Plan**
  - *Goals for today:*
    - (1) Understand how the code works and what needs to be fixed/changed/added for the next milestone.
* **Build**
  - *Shipped:* Goal 1.

* **Review**
  - *Clean-clone check:* Server works.

* **Handoff package:**
  - *Commitments before next Day 2:* Before the next Day 2 session, we will get ready to work on Milestone 3.

## 2026-12-10: Day 2 Workshop:
* **Present:** Vanshika, Emma

* **Scribe:** Vanshika

* **Standup**
  - *Vanshika:* Working on final project , completing some tests.
  - *Emma:* Working on final project, completing some tests.

* **Plan**
  - *Goals for today:*
    - (1) Complete all test and working on presentation final touch-up.
* **Build**
  - *Shipped:* Goal 1.

* **Review**
  - *Clean-clone check:* Everything is working well.

* **Handoff package:**
  - *Commitments before next Day 2:* No Next Day 2.
