import {Book} from "../models/Book"
import {BookDto} from "../models/dtos/BookDto";

export interface IBookRepository {
    getBookById(id: number): Book;

    getAllBooks(): Array<Book>;

    createBook(book: BookDto): Book;
}