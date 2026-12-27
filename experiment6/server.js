import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// Create Express application
const app = express();

// Get the current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to read and send HTML files
async function sendHTML(filename, res) {
    try {
        const filepath = path.join(__dirname, "public", filename);

        const content = await fs.readFile(filepath, "utf-8");

        res.status(200).type("html").send(content);
    } catch (error) {
        console.error("Error reading file:", error);

        res.status(500).send("Internal Server Error");
    }
}

// Home route
app.get("/", (req, res) => {
    sendHTML("index.html", res);
});

// About route
app.get("/about", (req, res) => {
    sendHTML("about.html", res);
});

// Contact route
app.get("/contact", (req, res) => {
    sendHTML("contact.html", res);
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});