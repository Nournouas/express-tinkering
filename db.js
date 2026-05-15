const authors = [
  {id: 1, name: "Boone"},
  {id: 2, name: "Nour"},
  {id: 3, name: "John"},
]

const books = [
  {id: 1, name: "Hitchikers Guide to The Galaxy"},
  {id: 2, name: "The Chess Player's Bible"},
  {id: 3, name: "Atomic Habits"},
]

async function getAuthorById(authorID){
  return authors.find(author => author.id === authorID);
}

async function getBookByID(bookID){
  return books.find(book => book.id === bookID);
}

module.exports = { getAuthorById, getBookByID };