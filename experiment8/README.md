# Experiment 8: MongoDB CRUD Operations Using mongosh

## Aim
To perform Insert, Find, Update and Delete operations on student records using MongoDB.

## Objectives
- Insert multiple documents into a collection.
- Retrieve records using comparison operators.
- Update student information using `$set`.
- Delete a selected student record.

## Software Requirements
- Visual Studio Code
- MongoDB Server
- MongoDB Compass with built-in MongoDB Shell

## Procedure
1. Open MongoDB Compass and connect to the local MongoDB server.
2. Select the `studentDB` database.
3. Open the built-in MongoDB Shell.
4. Insert five student documents using `insertMany()`.
5. Display all records using `find()`.
6. Find students older than 20 using `$gt`.
7. Update a student's age using `updateOne()` and `$set`.
8. Delete one student using `deleteOne()`.
9. Verify the remaining records using `find()`.

## CRUD Operations

### Insert
```javascript
db.students.insertMany([...])
```

### Read
```javascript
db.students.find()
db.students.find({ age: { $gt: 20 } })
```

### Update
```javascript
db.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
)
```

### Delete
```javascript
db.students.deleteOne({ rollNo: "CSE104" })
```

## Result
Successfully performed MongoDB CRUD operations using the built-in MongoDB Shell in MongoDB Compass. Inserted five student records, retrieved students older than 20, updated one student's age and deleted one student record.