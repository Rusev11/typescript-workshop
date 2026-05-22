import {MemberDto} from "../models/dtos/MemberDto";
import {BookDto} from "../models/dtos/BookDto";
import { BookIssueDto } from "../models/dtos/BookIssueDto";

export class Mapper {
    static mapBodyToMemberDto(body: any): MemberDto {
        return new MemberDto(body.name, body.email, body.phone, body.address);
    }
    static mapBodyToBookDto(body: any): BookDto {
        return new BookDto(body.title, body.subject, body.author, body.language);
    }
    static mapBodyToBookIssueDto(body: any): BookIssueDto {
        const issueDate = body.issueDate ? new Date(body.issueDate) : new Date();
        return new BookIssueDto(Number(body.memberId), Number(body.bookId), issueDate);
    }
}
