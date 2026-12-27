# Experiment 4: Building a Basic GraphQL API

## Aim
To set up a basic GraphQL API using GraphQL with Express integration.

## Objectives
- Understand GraphQL schema, type, query and resolver.
- Create a GraphQL endpoint using Express.
- Execute queries and interpret JSON responses.

## Software Requirements
- Node.js
- Visual Studio Code
- Express.js
- GraphQL
- express-graphql
- Web browser

## Procedure
1. Create a project folder named `Experiment-04-GraphQL-API`.
2. Initialize the project using `npm init -y`.
3. Set `"type": "module"` in package.json.
4. Install Express, GraphQL and express-graphql.
5. Create `server.js` and write the GraphQL API program.
6. Start the server using `node server.js`.
7. Open `http://localhost:4000/graphql`.
8. Execute GraphQL queries in GraphiQL.
9. Verify the JSON responses.

## Queries Used

### Retrieve all students
```graphql
query {
    students {
        id
        name
        age
        branch
    }
}
```

### Retrieve a student by ID
```graphql
query {
    student(id: "1") {
        id
        name
        age
        branch
    }
}
```

## Expected Output
The API returns student details in JSON format. The first query displays all students, while the second query displays the student matching the given ID.

## Result
A basic GraphQL API was successfully created using Node.js, Express and GraphQL. Queries were executed through GraphiQL and the JSON responses were verified.