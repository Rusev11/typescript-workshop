import { BookIssue } from "../models/BookIssue";
import { BookIssueDto } from "../models/dtos/BookIssueDto";
import { IBookIssueRepository } from "../repositories/IBookIssueRepository";
import { IBookRepository } from "../repositories/IBookRepository";
import { IMemberRepository } from "../repositories/IMemberRepository";
import { IBookIssueService } from "./IBookIssueService";

export class BookIssueService implements IBookIssueService {
    private issueRepository: IBookIssueRepository;
    private memberRepository: IMemberRepository;
    private bookRepository: IBookRepository;

    constructor(
        issueRepository: IBookIssueRepository,
        memberRepository: IMemberRepository,
        bookRepository: IBookRepository
    ) {
        this.issueRepository = issueRepository;
        this.memberRepository = memberRepository;
        this.bookRepository = bookRepository;
    }

    getAllIssues(): Array<BookIssue> {
        return this.issueRepository.getAllIssues();
    }

    getIssuesByMemberId(memberId: number): Array<BookIssue> {
        return this.issueRepository.getIssuesByMemberId(memberId);
    }

    createIssue(issue: BookIssueDto): BookIssue {
        const memberId = issue.getMemberId();
        const member = this.memberRepository.getMemberById(memberId) as any;
        if (!member) {
            throw new Error(`Member with id ${memberId} does not exist`);
        }

        const existingIssues = this.issueRepository.getIssuesByMemberId(memberId);
        if (existingIssues.length >= 3) {
            throw new Error(`Member with id ${memberId} already has 3 book issues`);
        }

        const bookId = issue.getBookId();
        const book = this.bookRepository.getBookById(bookId) as any;
        if (!book) {
            throw new Error(`Book with id ${bookId} does not exist`);
        }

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

