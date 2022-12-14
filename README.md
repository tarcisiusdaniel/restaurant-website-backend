# GroupProject-tarcxinkevjing-backend
## Iteration 1:
For our first iteration into the project, Kevin and Xinyu took responsibility in setting up the backend and mongoDB for the application. The work responsibilities are as followed: 
- Xinyu: 
-Implementing routes, controller, and DAO for the beginning getMenuItems() and getMenutItemsByCategory() that will be used for the display of items on the menu page.
- Kevin: 
-Trimmed down and uploaded the menu items to a MongoDB Atlas 
-Uploaded the repo on Netflify
-Created the readME for this backend iteration. 

##### Screenshots

![Successful get Call](./screenshots/insomnia_get.png)
To test the whether the backend was working, Xinyu was used Insomnia and was able to get all of the menu items from out database.


##### Problems and Challenges
Initially we had both frontend and backend setup in the same repo. However, our group discovered that we would eventually run into problems when came time to deploy, so we had to create two repositories and upload each part separately, which is why some personal branches and tags from github are not used since mostly Xinyu uploaded into the new repo.


## Iteration 2: 
For our second iteration into the project, Kevin made modifications to the json of the Mongodb file. Originally, the file contained over thousands of entries each non descriptive names and item description and had stock photos that were not very restaurant-like. We decided to trim down the json so that it was at a more mangable size as well as renamed/reworded the name and description of the items, as well created links to new images that would suit the website that we are creating better. We also created the APIs necessary for carting and checking out system.

#### Screenshots

![Updated Json](./screenshots/json.png)
For the database and our website, we will be using the id, name, desc, and img link. The rate and country will not be used for this project.

#### Problems and Challenges
While we were deciding on what details to include, the images were not originally going to be added. However, asking further planning, we decided that including the images might be important depending on what we wanted for the last iteration 3 release to look like

## Iteration 3:
- Kevin: implemented function deleteCart, research and implement search function by adding filter and update corresponding controllers for getMenu function so that customers can search by typing name of the food
- Xinyu: added route, controller and and dao for getSearchItem and getSearchID so that customers can search food by id as well as by typing substring of a given food

#### Screenshots
![searchByName1](./screenshots/searchByName1.png)
![searchByName2](./screenshots/searchByName2.png)
![searchByID](./screenshots/searchByID.jpg)

#### Problems and Challenges
The object we are trying to get is imbedded as a list inside of the foodCategory object, so it keeps returning the entire foodCategory, we resolve it by creating a new collection with plain layout for each food so that we can return specific food given the id or food name.