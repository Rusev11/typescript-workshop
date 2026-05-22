export class BookDto {
    private title: string;
    private subject: string;
    private author: string;
    private language: string;

    constructor(title: string, subject: string, author: string, language: string) {
        this.title = title;
        this.subject = subject;
        this.author = author;
        this.language = language;
    }

    getTitle(): string {
        return this.title;
    }

    setTitle(value: string) {
        this.title = value;
    }

    getSubject(): string {
        return this.subject;
    }

    setSubject(value: string) {
        this.subject = value;
    }

    getAuthor(): string {
        return this.author;
    }

    setAuthor(value: string) {
        this.author = value;
    }

    getLanguage(): string {
        return this.language;
    }

    setLanguage(value: string) {
        this.language = value;
    }
}