const express = require("express");
const path = require("path");
const { writeLibraryData, getRecords, deleteRecord } = require("./services");

const router = express.Router();
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/library.html"));
});

router.get("/write-data", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/write-data.html"));
});

router.get("/view-data", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/view-data.html"));
});

router.get("/browse-data", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/browse.html"));
});

// ===== API Routes =====

// GET all books 
router.get("/get-books", getRecords);

// POST a new book 
router.post("/submit-book", async (req, res) => {
    const newBook = req.body;
    const savedBook = await writeLibraryData(newBook);

    if (savedBook) {
        res.status(200).json({ message: "Book saved successfully!", data: savedBook });
    } else {
        res.status(500).json({ message: "Error saving book." });
    }
});

// DELETE a book
router.delete("/delete-record", deleteRecord);

module.exports = router;
