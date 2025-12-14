const { MongoClient, ObjectId } = require("mongodb");

const dbURL = "mongodb://127.0.0.1";   // local MongoDB
const client = new MongoClient(dbURL);  

const DB_NAME = "libraryDB";
const COLLECTION = "books";

//Write
async function writeLibraryData(newBook) {
    try {
        const conn = await client.connect();
        const db = conn.db(DB_NAME);
        const coll = db.collection(COLLECTION);

        const bookToInsert = {
            bookTitle: newBook.title,
            author: newBook.author,
            publisher: newBook.publisher,
            yearPublished: newBook.yearPublished,
            isbn: newBook.isbn
        };

        const result = await coll.insertOne(bookToInsert);
        await conn.close();

      
        return { ...bookToInsert, _id: result.insertedId };

    } catch (err) {
        console.error("Mongo Insert Error:", err);
        return null;
    }
}

//Read Books
async function getRecords(req, res) {
    try {
        const conn = await client.connect();
        const db = conn.db(DB_NAME);
        const coll = db.collection(COLLECTION);

        const books = await coll.find().sort({ bookTitle: 1 }).toArray();

        await conn.close();
        return res.json({ msg: "SUCCESS", fredData: books });

    } catch (err) {
        console.error("Mongo Read Error:", err);
        return res.json({ msg: "Error: " + err });
    }
}

//DELETE
async function deleteRecord(req, res) {
    const deleteID = req.body.id;  // comes from client

    try {
        const conn = await client.connect();
        const db = conn.db(DB_NAME);
        const coll = db.collection(COLLECTION);

        const mongoID = new ObjectId(deleteID);
        const search = { _id: mongoID };

        const result = await coll.deleteOne(search);
        await conn.close();

        if (result.deletedCount === 0) {
            return res.status(404).json({ success: false, message: "Record not found" });
        }

        return res.json({ success: true });

    } catch (err) {
        console.error("Mongo Delete Error:", err);
        return res.status(500).json({ success: false, message: "Failed to delete" });
    }
}

const services = {
    writeLibraryData,
    getRecords,
    deleteRecord
};

module.exports = services;
