const http = require("http");

// In-memory student records
let students = [
    { id: 1, name: "Aarav", age: 20 }
];

// Helper function to send JSON response
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });
    res.end(JSON.stringify(data));
}

// Helper function to read JSON request body
function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const method = req.method;
    const url = new URL(req.url, "http://localhost");
    const pathname = url.pathname;

    // GET: Retrieve all students
    if (method === "GET" && pathname === "/students") {
        return sendResponse(res, 200, students);
    }

    // POST: Add a new student
    if (method === "POST" && pathname === "/students") {
        try {
            const body = await getRequestBody(req);

            if (
                typeof body.name !== "string" ||
                !body.name.trim() ||
                !Number.isInteger(body.age) ||
                body.age <= 0
            ) {
                return sendResponse(res, 400, {
                    message: "Valid name and positive age are required"
                });
            }

            const newStudent = {
                id: Date.now(),
                name: body.name.trim(),
                age: body.age
            };

            students.push(newStudent);

            return sendResponse(res, 201, newStudent);
        } catch (error) {
            return sendResponse(res, 400, {
                message: "Invalid JSON data"
            });
        }
    }

    // PUT: Update an existing student
    if (method === "PUT" && pathname.startsWith("/students/")) {
        const id = Number(pathname.split("/")[2]);
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendResponse(res, 404, {
                message: "Student not found"
            });
        }

        try {
            const body = await getRequestBody(req);

            if (
                typeof body.name !== "string" ||
                !body.name.trim() ||
                !Number.isInteger(body.age) ||
                body.age <= 0
            ) {
                return sendResponse(res, 400, {
                    message: "Valid name and positive age are required"
                });
            }

            student.name = body.name.trim();
            student.age = body.age;

            return sendResponse(res, 200, student);
        } catch (error) {
            return sendResponse(res, 400, {
                message: "Invalid JSON data"
            });
        }
    }

    // DELETE: Remove a student
    if (method === "DELETE" && pathname.startsWith("/students/")) {
        const id = Number(pathname.split("/")[2]);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendResponse(res, 404, {
                message: "Student not found"
            });
        }

        students.splice(index, 1);

        return sendResponse(res, 200, {
            message: "Student deleted"
        });
    }

    // Handle unknown routes
    return sendResponse(res, 404, {
        message: "Route not found"
    });
});

// Start server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});