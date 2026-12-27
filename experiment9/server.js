
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Student Schema
const studentSchema = new mongoose.Schema({
    rollNo: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 1
    },
    branch: {
        type: String,
        required: true
    }
});

const Student = mongoose.model("Student", studentSchema);

// POST - Add Student
app.post("/students", async (req, res) => {
    try {
        const { rollNo, name, age, branch } = req.body;

        if (!rollNo || !name || age === undefined || !branch) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const student = new Student({
            rollNo,
            name,
            age,
            branch
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });

    } catch (error) {
        console.error("POST error:", error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: "Roll number already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// GET - Display All Students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        console.error("GET error:", error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// PUT - Update Student
app.put("/students/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const allowedFields = ["rollNo", "name", "age", "branch"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {
        console.error("PUT error:", error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: "Roll number already exists"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - Delete Student
app.delete("/students/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error("DELETE error:", error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Connect MongoDB and Start Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });

    