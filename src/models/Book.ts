export class Book {
    private id: number;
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

    getId(): number {
        return this.id;
    }

    setId(id: number): void {
        this.id = id;
    }

    getTitle(): string {
        return this.title;
    }

    setTitle(title: string): void {
        this.title = title;
    }

    getSubject(): string {
        return this.subject;
    }

    setSubject(subject: string): void {
        this.subject = subject;
    }

    getAuthor(): string {
        return this.author;
    }

    setAuthor(author: string): void {
        this.author = author;
    }

    getLanguage(): string {
        return this.language;
    }

    setLanguage(language: string): void {
        this.language = language;
    }
}