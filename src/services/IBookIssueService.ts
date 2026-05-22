import { BookIssue } from "../models/BookIssue";
import { BookIssueDto } from "../models/dtos/BookIssueDto";

export interface IBookIssueService {
    getAllIssues(): Array<BookIssue>;
    getIssuesByMemberId(memberId: number): Array<BookIssue>;
    createIssue(issue: BookIssueDto): BookIssue;
    deleteIssueById(issueId: number): boolean;
}

