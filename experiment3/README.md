
# Experiment 3: Creating a Basic HTTP Server Using Node.js

## Aim
To create a basic HTTP server using Node.js that responds with "Hello World" and returns appropriate HTTP response headers and status codes.

## Software Requirements
- Node.js
- Visual Studio Code
- Google Chrome
- Git and GitHub

## Introduction
Node.js provides a built-in HTTP module that allows developers to create web servers. An HTTP server receives requests from clients and sends appropriate responses.

## Procedure
1. Create a project folder named exp03-http.
2. Open the folder in Visual Studio Code.
3. Initialize the project using npm init -y.
4. Create a JavaScript file named server.js.
5. Import the built-in HTTP module using require('http').
6. Create the server using http.createServer().
7. Set the response status code to 200.
8. Set the Content-Type and custom response headers.
9. Send the response using res.end().
10. Start the server using server.listen() on port 3000.
11. Open http://localhost:3000 in a web browser.
12. Verify the response and HTTP headers.

## Program
The server.js file uses the Node.js HTTP module to create a server that displays "Hello World" when accessed through a browser.

## Command to Execute
node server.js

## Expected Output

Terminal:
Server running at http://localhost:3000

Browser:
Hello World

HTTP Status Code:
200 OK

Response Headers:
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I

## Result
Successfully created and executed a basic HTTP server using Node.js. The server displays "Hello World" in the browser and returns the appropriate HTTP response headers and status code.

## Conclusion
This experiment helped us understand the working of the Node.js HTTP module, creation of an HTTP server, handling client requests, sending server responses, and using HTTP status codes and response headers.
