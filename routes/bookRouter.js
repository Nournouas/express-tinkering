const express = require("express");
const { getBookById } = require("../controllers/bookController");
const bookRouter = express.Router();

bookRouter.get("/", (req, res) => res.send("All books"));
bookRouter.get("/:bookId", getBookById);
bookRouter.get("/:bookId/reserve", (req, res) => {
    const { bookId } = req.params;
    res.send(`Reserve Book ID: ${bookId}`);
});

bookRouter.post("/:bookId/reserve", (req, res) => {
    const { bookId } = req.params;
    console.log("reserving")
    res.send(`post Reserve Book ID: ${bookId}`);
});

module.exports = bookRouter;