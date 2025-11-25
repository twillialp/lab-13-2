const Book = require('../models/Book');

const createBook = async (req, res) => {
    try {
      const book = await Book.create(req.body);
      res.status(201).json(book);
    } catch (error) {
      res.status(400).json({ error: 'pithy error message' });
    }
};

const getAllBooks = async (req, res) => {
try{
    const books = await Book.find();
    res.json(books);
}catch (error) {
    res.status(500).json({ error: 'Internal server error' });
}
}

const getBookById = async (req, res) => {
    async (req, res) => {
        try{
            const book = await Book.findById(req.params.id);
   
            res.json(book);
        }catch (error){
            res.status(404).json({ error: 'Book not found' });
        }
    } 
}

const deleteBook = async (req, res) => {

        try{
            const removeBook = await Book.findByIdAndDelete(req.params.id);
            res.json(`Deleted book: ${removeBook.title}`)
        } catch (error) {
         res.status(404).json({ error: error.message });
        }
    } 

const updateBook = async (req, res) => {
    try{
            const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(updatedBook);
    } catch{
        res.status(404).json({ error: error.message });
    }
}

module.exports = {createBook, getAllBooks, getBookById, deleteBook, updateBook};
