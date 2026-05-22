export class BookIssue {
    private id: number;
    private memberId: number;
    private bookId: number;
    private issueDate: Date;

    constructor(memberId: number, bookId: number, issueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.issueDate = issueDate;
    }

    getId(): number {
        return this.id;
    }

    setId(id: number): void {
        this.id = id;
    }

    getMemberId(): number {
        return this.memberId;
    }

    getBookByIdId(): number {
        return this.bookId;
    }

    getIssueDate(): Date {
        return this.issueDate;
    }

    setIssueDate(issueDate: Date): void {
        this.issueDate = issueDate;
    }

    setMemberId(memberId: number): void {
        this.memberId = memberId;
    }

    setBookId(bookId: number): void {
        this.bookId = bookId;
    }
}
