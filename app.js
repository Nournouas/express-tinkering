const express = require("express");
const authorRouter = require("./routes/authorRouter");
const indexRouter = require("./routes/indexRouter");
const bookRouter = require("./routes/bookRouter");
const app = express();

//This is a route
app.use("/authors", authorRouter);
app.use("/books", bookRouter);
app.use("/", indexRouter);

// Every thrown error in the application or the previous middleware function calling `next` with an error as an argument will eventually go to this middleware function
app.use((err, req, res, next) => {
  console.error(err.name);
  res.status(err.status || 500).send(err.message);
});

const PORT = parseInt(process.env.PORT);

app.listen(PORT, (error) => {
    if (error) throw error;

    console.log(`My First Express App - listening on port ${PORT}!`);
})