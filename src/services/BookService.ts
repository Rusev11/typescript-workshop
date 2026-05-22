import { BookDto } from "../models/dtos/BookDto";
import { Book } from "../models/Book"
import { IBookService } from "./IBookService";
import {IBookRepository} from "../repositories/IBookRepository";

export class BookService implements IBookService {
    private bookRepository: IBookRepository;
    constructor(bookRepository: IBookRepository) {
        this.bookRepository = bookRepository;
    }
    getBookById(id: number): Book {
        return this.bookRepository.getBookById(id);
    }
    getAllBooks(): Array<Book> {
        return this.bookRepository.getAllBooks();
    }
    createBook(book: BookDto): Book {
        return this.bookRepository.createBook(book);
    }
}
