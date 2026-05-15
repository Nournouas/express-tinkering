const express = require("express")
const indexRouter = express.Router();

indexRouter.get("/", (req, res) => res.send("Home Page"));
indexRouter.get("/about", (req, res) => res.send("About Page"));
indexRouter.get("/contact", (req, res) => res.send("Contact Page"));
indexRouter.post("/contact", (req, res) => {
    console.log("contacting");
    res.send("post Page")
});

module.exports = indexRouter;