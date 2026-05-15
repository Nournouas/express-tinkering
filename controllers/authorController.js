const db = require("../db");
const SpecialError = require("../errors/SpecialError");


const getAuthorById = async (req, res) => {
  const { authorId } = req.params;

  const author = await db.getAuthorById(Number(authorId));

  if (!author) {
    throw new SpecialError("author not found")
  }

  res.send(`Author Name: ${author.name}`);
};

module.exports = { getAuthorById }