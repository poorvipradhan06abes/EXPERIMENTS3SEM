# Experiment 6: Express Server Serving Multiple HTML Pages

## Aim
To create an Express.js server that serves separate HTML files for Home, About and Contact pages using the fs module.

## Objectives
- Create an Express application.
- Define routes for different URL paths.
- Read and send HTML files using the fs module.
- Handle unknown routes with a 404 response.

## Software Requirements
- Node.js
- Visual Studio Code
- Express.js
- Web Browser

## Procedure
1. Create a project folder named Experiment-06-Express-Pages.
2. Initialize the project using `npm init -y`.
3. Install Express using `npm install express`.
4. Set `"type": "module"` in package.json.
5. Create a public folder.
6. Create index.html, about.html and contact.html.
7. Create server.js using Express and the fs module.
8. Define routes for Home, About and Contact pages.
9. Start the server using `node server.js`.
10. Test all routes in a browser.

## Routes and Expected Output

| URL | Expected Output | Status |
|---|---|---|
| / | Home Page | 200 |
| /about | About Page | 200 |
| /contact | Contact Page | 200 |
| /services | Page not found | 404 |

## Result
Successfully created an Express.js server that serves multiple HTML pages using the fs module. All routes were tested successfully, including the 404 error handling for unknown routes.