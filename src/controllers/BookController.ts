import {Elysia, t} from "elysia";
import {BookService} from "../services/BookService"
import {IBookRepository} from "../repositories/IBookRepository"
import {IBookService} from "../services/IBookService"
import {BookRepository} from "../repositories/BookRepository";
import {Book} from "../models/Book"
import {BookDto} from "../models/dtos/BookDto";
import { Mapper } from "../utils/mapper";   

const bookRepository: IBookRepository = new BookRepository()
const bookService: IBookService = new BookService(bookRepository)

export const bookController = new Elysia({prefix: "/books"})
    .get("/", (): Array<Book> => {
        return bookService.getAllBooks();
    })
    .get("/:id", ({params}): Book => {
        return bookService.getBookById(params.id);
    }, {
        params: t.Object({
            id: t.Number()
        })
    })
    .post("/", ({body}) => {
        const book = bookService.createBook(Mapper.mapBodyToBookDto(body));
        return Response.json(book);
    }, {
        body: t.Object({
            title: t.String({minLength: 2}),
            subject: t.String({minLength: 32}),
            author: t.String({minLength: 3}),
            language: t.String({minLength: 2})
        })
    })