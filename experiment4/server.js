import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

const app = express();

// Sample student records
const students = [
    { id: "1", name: "Aarav", age: 20, branch: "CSE" },
    { id: "2", name: "Diya", age: 21, branch: "IT" }
];

// Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
        branch: String!
    }

    type Query {
        students: [Student!]!
        student(id: ID!): Student
    }
`);

// Resolver functions
const root = {
    students: () => students,

    student: ({ id }) => {
        return students.find(student => student.id === id);
    }
};

// GraphQL endpoint
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// Start server
app.listen(4000, () => {
    console.log("GraphQL server running at http://localhost:4000/graphql");
});