import db from "../database/db";
import { BookIssue } from "../models/BookIssue";
import { BookIssueDto } from "../models/dtos/BookIssueDto";
import { IBookIssueRepository } from "./IBookIssueRepository";

export class BookIssueRepository implements IBookIssueRepository {
    getAllIssues(): Array<BookIssue> {
        return db.prepare("SELECT * FROM book_issues").all() as any;
    }

    getIssuesByMemberId(memberId: number): Array<BookIssue> {
        return db.prepare("SELECT * FROM book_issues WHERE memberId = ?").all(memberId) as any;
    }

    getIssueByBookId(bookId: number): BookIssue | undefined {
        return db.prepare("SELECT * FROM book_issues WHERE bookId = ?").get(bookId) as any;
    }

    createIssue(dto: BookIssueDto): BookIssue {
        const dbResponse = db
            .prepare("INSERT INTO book_issues(memberId, bookId, issueDate) VALUES(?, ?, ?)")
            .run(dto.getMemberId(), dto.getBookId(), dto.getIssueDate().toISOString());

        const issue = new BookIssue(dto.getMemberId(), dto.getBookId(), dto.getIssueDate());
        issue.setId(Number(dbResponse.lastInsertRowid));
        return issue;
    }

    deleteIssueById(issueId: number): boolean {
        const res = db.prepare("DELETE FROM book_issues WHERE id = ?").run(issueId);
        return res.changes > 0;
    }
}

