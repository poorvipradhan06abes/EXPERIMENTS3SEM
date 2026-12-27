# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
To create routes that handle GET, POST, PUT and DELETE requests in Node.js using the built-in HTTP module.

## Objectives
- Understand HTTP methods.
- Read and parse JSON request bodies.
- Implement basic CRUD operations.

## Software Requirements
- Node.js
- Visual Studio Code
- Postman

## Technologies Used
- Node.js
- HTTP module
- JavaScript
- JSON

## Procedure
1. Create a project folder named Experiment-05-CRUD-Routes.
2. Initialize the project using `npm init -y`.
3. Create a file named `server.js`.
4. Import the built-in HTTP module.
5. Create an in-memory array of student records.
6. Implement GET to retrieve students.
7. Implement POST to add a student.
8. Implement PUT to update a student.
9. Implement DELETE to remove a student.
10. Run the server using `node server.js`.
11. Test all four methods using Postman.

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| GET | /students | Retrieve all students |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Expected Output
- GET returns all student records with status 200.
- POST creates a student with status 201.
- PUT updates student details with status 200.
- DELETE removes a student with status 200.

## Result
Successfully implemented and tested GET, POST, PUT and DELETE routes in Node.js using the built-in HTTP module.