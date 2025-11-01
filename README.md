Advanced Web Technology (AWT) Lab
This repository contains the complete lab cycle programs for the B.Tech CSE Advanced Web Technology (AWT) course. The experiments cover core JavaScript, server-side development with Node.js & Express.js, and front-end development using React.js.

🚀 Technologies Covered
Core: HTML5, CSS3, JavaScript (ES6+)

Backend: Node.js, Express.js

Frontend: React.js

Database: MongoDB (with Mongoose)

Middleware: Multer (for file uploads), express.json(), custom logging middleware

Tools: Postman (for API testing), npm

📂 List of Experiments
1. JavaScript Fundamentals
A collection of programs covering core JavaScript concepts, DOM manipulation, and problem-solving.

Calculate the square of a number entered by the user.

Create a student object with properties (name, rollNo, marks) and a method to calculate the average.

Write a function that accepts a string and returns the number of vowels in it.

Create a form with a text input and a button to display the entered text below it.

Render movie details (name, starring, language, ratings) from an array of objects.

Generate a table of numbers (from 5 to 15) and their corresponding squares and cubes.

Take three numbers as input using prompt and output the largest of the three.

2. Server-Side with Node.js & Express.js (Cycle 4)
Building and managing a backend API, handling requests, and connecting to a database.

Part A: Express.js Basics & Routing

Install Express.js and write a simple server that responds "Hello Express" at http://localhost:3000/.

Create basic static routes for / (Home Page), /about (About Page), and /contact (Contact Page).

Create a dynamic route /user/:id that displays the message "User ID is <id>".

Define routes to handle GET, PUT, and DELETE requests, testing them with Postman.

Send an HTML file as a response when the root URL (/) is accessed.

Part B: Middleware & Static Files

Implement built-in middleware (express.json()) for parsing JSON data and custom middleware for logging request information.

Configure Express to serve static resources (e.g., CSS, images) using the express.static middleware.

Create an express.Router for /data routes and implement router-level middleware to log method and URL.

Part C: Error Handling, File Uploads & MongoDB

Create a route that validates incoming data and uses error-handling middleware.

Develop custom error-handling middleware to manage and log errors.

Implement a route for file uploads using multer middleware.

Set up a connection to MongoDB using Mongoose and implement full CRUD (Create, Read, Update, Delete) operations.

3. Frontend Development with React.js
Building dynamic and interactive user interfaces using the React library.

Create a React component with inline styles and event handling to change its appearance (e.g., text color) on a button click.

Implement a counter component using the useState hook to increment and decrement a value.

Use props to pass course data to a child component, dynamically rendering content.

Set up client-side navigation between a "Home" and "About" page using React Router.

Create a React form with "Name" and "Email" fields, implementing validation to display error messages for empty or invalid inputs.
