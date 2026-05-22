import { BookIssue } from "../models/BookIssue";
import { BookIssueDto } from "../models/dtos/BookIssueDto";
import { IBookIssueRepository } from "../repositories/IBookIssueRepository";
import { IBookIssueService } from "./IBookIssueService";

export class BookIssueService implements IBookIssueService {
    private issueRepository: IBookIssueRepository;

    constructor(issueRepository: IBookIssueRepository) {
        this.issueRepository = issueRepository;
    }

    getAllIssues(): Array<BookIssue> {
        return this.issueRepository.getAllIssues();
    }

    getIssuesByMemberId(memberId: number): Array<BookIssue> {
        return this.issueRepository.getIssuesByMemberId(memberId);
    }

    createIssue(issue: BookIssueDto): BookIssue {
        const memberId = issue.getMemberId();
        const existingIssues = this.issueRepository.getIssuesByMemberId(memberId);
        if (existingIssues.length >= 3) {
            throw new Error(`Member with id ${memberId} already has 3 book issues`);
        }

        const bookId = issue.getBookId();
        const existingForBook = this.issueRepository.getIssueByBookId(bookId);
        if (existingForBook) {
            throw new Error(`Book with id ${bookId} is already issued`);
        }

        return this.issueRepository.createIssue(issue);
    }

    deleteIssueById(issueId: number): boolean {
        return this.issueRepository.deleteIssueById(issueId);
    }
}

