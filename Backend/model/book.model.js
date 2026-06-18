import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: String,
    name: String,
    price: Number,
    category: String,
    image: String,

})

const Book = mongoose.model("Book", bookSchema);
export default Book;
