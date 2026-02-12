import express from 'express';
import path from 'path';
import { readBooks, addBook, deleteBook, searchBooks } from './services/bookFileDb';

const app = express();
const PORT = 3000;

// TODO 5: Middleware for HTML form (urlencoded)
app.use(express.urlencoded({ extended: true }));

// TODO 6: Middleware for JSON (optional/API tester)
app.use(express.json());

// TODO 7: Static middleware for public folder
app.use(express.static(path.join(process.cwd(), "public")));

// TODO 8: GET /books -> return JSON array
app.get('/books', (req, res) => {
    res.json(readBooks());
});

// TODO 9 & 10: POST /books/add -> receive bookName and redirect
app.post('/books/add', (req, res) => {
    const { bookName } = req.body; // Read bookName from req.body
    if (addBook(bookName)) {
        res.redirect('/'); // Success -> redirect to home
    } else {
        res.status(400).send("Book name is required!"); // Missing/empty -> 400
    }
});

// Challenge routes
app.get('/books/search', (req, res) => {
    res.json(searchBooks(req.query.q as string || ""));
});

app.post('/books/delete', (req, res) => {
    deleteBook(Number(req.body.bookNo));
    res.redirect('/');
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));