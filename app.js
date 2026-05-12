const express = require("express");
const app = express();

//This is a route
app.get("/", (req, res) => res.send("Hello"));

const PORT = parseInt(process.env.PORT);

app.listen(PORT, (error) => {
    if (error) throw error;

    console.log(`My First Express App - listening on port ${PORT}!`);
})