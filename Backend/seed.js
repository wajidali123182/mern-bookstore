import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import Book from "./model/book.model.js";

dotenv.config();

const URI = process.env.MONGODBURI || "mongodb://localhost:27017/bookStore";

const seedData = async () => {
    try {
        await mongoose.connect(URI);
        console.log("Connected to MongoDB");

        // Try to drop the problematic index if it exists in users or books
        try {
            await mongoose.connection.collection('users').dropIndex('email_1');
            console.log("Dropped email_1 index from users collection");
        } catch (err) {
            // ignore if doesn't exist
        }
        try {
            await mongoose.connection.collection('books').dropIndex('email_1');
            console.log("Dropped email_1 index from books collection");
        } catch (err) {
            // ignore if doesn't exist
        }

        // Read the JSON file
        const rawData = fs.readFileSync("../Frontend/src/assets/list.json");
        const books = JSON.parse(rawData);

        // Delete existing books
        await Book.deleteMany({});
        console.log("Cleared existing books");

        // Insert new books
        await Book.insertMany(books);
        console.log(`Successfully added ${books.length} books to the MongoDB 'books' collection!`);

    } catch (error) {
        console.log("Error: ", error);
    } finally {
        mongoose.connection.close();
    }
};

seedData();
