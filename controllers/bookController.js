const db = require("../db");
const SpecialError = require("../errors/SpecialError");


const getBookById = async (req, res) => {
  const { bookId } = req.params;

  const book = await db.getBookByID(Number(bookId));

  if (!book){
    throw new SpecialError("Book not found")
  }
  
  res.send(`Book Name: ${book.name}`);
}

module.exports = { getBookById }