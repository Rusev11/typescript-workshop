export class BookIssueDto {
    private memberId: number;
    private bookId: number;
    private issueDate: Date;

    constructor(memberId: number, bookId: number, issueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.issueDate = issueDate;
    }

    getMemberId(): number {
        return this.memberId;
    }

    setMemberId(value: number) {
        this.memberId = value;
    }

    getBookId(): number {
        return this.bookId;
    }

    setBookId(value: number) {
        this.bookId = value;
    }

    getIssueDate(): Date {
        return this.issueDate;
    }

    setIssueDate(value: Date) {
        this.issueDate = value;
    }
}

