import db from "../database/db"
import {IBookRepository} from "./IBookRepository"
import {Book} from "../models/Book"
import {BookDto} from "../models/dtos/BookDto";

export class BookRepository implements IBookRepository {
    getBookById(id: number): Book {
        return db.prepare("SELECT * FROM books WHERE id = ?").get(id)
    }

    getAllBooks(): Array<Book> {
        return db.prepare("SELECT * FROM books").all()
    }

    createBook(bookDto: BookDto): Book {
        let dbResponse = db.prepare("INSERT INTO books(title, subject, author, language) VALUES(?, ?, ?, ?)")
            .run(
                bookDto.getTitle(),
                bookDto.getSubject(),
                bookDto.getAuthor(),
                bookDto.getLanguage()
            )
        let book = new Book(bookDto.getTitle(), bookDto.getSubject(), bookDto.getAuthor(), bookDto.getLanguage())
        book.setId(dbResponse.lastInsertRowid.toString())
        return book
    }
}