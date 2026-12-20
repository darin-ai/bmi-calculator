# Assignment 2: BMI Calculator

A Node.js and Express application that calculates BMI on the server.

## How to run

1. Open the project folder in VS Code.
2. Open a terminal.
3. Run:

```bash
npm install
npm start
```

4. Open http://localhost:3000 in your browser.

Run `npm test` to check the model and routes.

## Project structure

- server.js — starts the server on port 3000.
- app.js — creates the Express application, middleware and error handlers.
- routes/bmiRoutes.js — defines GET and POST routes.
- controllers/bmiController.js — handles HTTP requests and responses.
- models/bmiModel.js — validates input, calculates BMI and determines the category.
- views/index.html — HTML form.
- public/style.css — responsive styling.
- public/script.js — sends requests using fetch and displays the response.

## API

GET / returns the HTML form.

POST /calculate-bmi accepts JSON, for example:

```json
{"weight":70,"height":1.75}
```

Response (200):

```json
{"bmi":22.86,"category":"Normal weight"}
```

Invalid or missing input returns 400. An unknown route returns 404.

## Defense notes

- Node.js runs JavaScript outside the browser.
- Express is a framework that simplifies HTTP servers and routing.
- npm installs dependencies; package.json stores project information, scripts and dependencies.
- GET requests retrieve resources, while POST requests submit data for processing.
- The browser sends JSON using fetch. Express parses it using express.json().
- The router connects the request to the controller. The controller calls the model, then returns JSON.
- MVC separates the model (logic), view (interface) and controller (request handling).
- require() imports modules and module.exports makes functions available to other files.
- Async/await lets us wait for a Promise without blocking the event loop. The controller uses fs.readFile from node:fs/promises to read HTML asynchronously.
- The browser also uses async/await to wait for the HTTP response.
- BMI categories are selected before rounding, so a value close to a boundary is classified correctly.
