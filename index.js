const express = require('express')
const app = express()
const port = 3000
app.use(express.json());
const books = [
  { id: 1, title: "Half Girlfriend", author: "Chetan Bhagat", year: 2014},
  { id: 2, title: "Brida", author: "Paulo Coelho", year: 1990 },
  { id: 3, title: "Till the last Breath...", author: "Durjoy Datta", year: 2015 }
];

app.get('/books', (req, res) => {
  res.json(books)
})

app.get('/books/:bookId',(req,res,next)=>{
const bookId=parseInt(req.params.bookId)
if(bookId > 0 && bookId<=books.length)
{
    next()
}
else
{
 res.send("Book not found")
}
},(req,res)=>{
    const bookId=parseInt(req.params.bookId)
    res.json(books[bookId-1])
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
