import { BookIssue } from "../models/BookIssue";
import { BookIssueDto } from "../models/dtos/BookIssueDto";

export interface IBookIssueRepository {
    getAllIssues(): Array<BookIssue>;
    getIssuesByMemberId(memberId: number): Array<BookIssue>;
    getIssueByBookId(bookId: number): BookIssue | undefined;
    createIssue(issue: BookIssueDto): BookIssue;
    deleteIssueById(issueId: number): boolean;
}

