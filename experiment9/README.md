# Experiment 9: Developing a REST API Using Express and MongoDB

## Aim
To develop a REST API using Node.js, Express.js and MongoDB to perform CRUD operations on student records.

## Objectives
- To connect an Express application with MongoDB using Mongoose.
- To create REST API routes for student records.
- To perform Create, Read, Update and Delete operations.
- To test API endpoints using Postman.

## Software Requirements
- Visual Studio Code
- Node.js
- MongoDB Compass
- Postman

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

## Installation

Install the required packages:

```bash
npm install express mongoose dotenv
```

## Database Configuration

Database Name: `studentdb`

Collection Name: `students`

MongoDB connection string:

```text
mongodb://127.0.0.1:27017/studentdb
```

## Running the Application

Start the server using:

```bash
node server.js
```

Expected output:

```text
MongoDB connected successfully
Server running at http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## Sample Student Data

```json
{
  "rollNo": "CSE301",
  "name": "Aarav Sharma",
  "age": 20,
  "branch": "CSE"
}
```

## Testing

All four API operations were tested successfully using Postman.

- POST: Student record inserted successfully.
- GET: Student records retrieved successfully.
- PUT: Student details updated successfully.
- DELETE: Student record deleted successfully.

The database operations were also verified using MongoDB Compass.

## Result

Successfully developed and tested a REST API using Express.js and MongoDB. All CRUD operations were performed successfully using Postman.