const express = require("express")
const { getAuthorById } = require("../controllers/authorController")

const authorRouter = express.Router();

authorRouter.get("/", (req, res) => res.send("All authors"));
authorRouter.get("/:authorId", getAuthorById);

module.exports = authorRouter;