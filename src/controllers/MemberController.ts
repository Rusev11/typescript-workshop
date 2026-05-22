import { Elysia, t } from "elysia";
import { Member } from "../models/Member";
import { BookIssue } from "../models/BookIssue";
import { IMemberService } from "../services/IMemberService";
import { MemberService } from "../services/memberService";
import { IMemberRepository } from "../repositories/IMemberRepository";
import { MemberRepository } from "../repositories/MemberRepository";
import { Mapper } from "../utils/mapper";
import { IBookIssueRepository } from "../repositories/IBookIssueRepository";
import { BookIssueRepository } from "../repositories/BookIssueRepository";
import { IBookIssueService } from "../services/IBookIssueService";
import { BookIssueService } from "../services/BookIssueService";
import { IBookRepository } from "../repositories/IBookRepository";
import { BookRepository } from "../repositories/BookRepository";

const memberRepository: IMemberRepository = new MemberRepository()
const memberService: IMemberService = new MemberService(memberRepository)

const issueRepository: IBookIssueRepository = new BookIssueRepository();
const bookRepository: IBookRepository = new BookRepository();
const issueService: IBookIssueService = new BookIssueService(issueRepository, memberRepository, bookRepository);

// Export this as a plugin (no .listen here). app.ts should be the only entrypoint.
export const memberController = new Elysia({ prefix: "/members" })
    .get("/", (): Array<Member> => {
        console.log("here1");
        return memberService.getAllMembers();
    })
    .get("/:id", ({ params }): Member => {
        return memberService.getMemberById(params.id);
    }, {
        params: t.Object({
            id: t.Number()
        })
    })
    .get("/:id/issues", ({ params }) => {
        const issues: Array<BookIssue> = issueService.getIssuesByMemberId(params.id);
        return Response.json(issues);
    }, {
        params: t.Object({
            id: t.Number()
        })
    })
    .post("/", ({ body }) => {
        const member = memberService.createMember(Mapper.mapBodyToMemberDto(body));
        return Response.json(member);
    }, {
        body: t.Object({
            name: t.String({ minLength: 3 }),
            email: t.String({ format: "email" }),
            phone: t.String({ minLength: 8 }),
            address: t.String({ minLength: 5 }),
        })
    })
    .put("/:id", ({ params, body }) => {
        return { updated: true, id: params.id, body };
    }, {
        body: t.Object({
            name: t.String({ minLength: 3 }),
            email: t.String({ format: "email" }),
            phone: t.String({ minLength: 8 }),
            address: t.String({ minLength: 5 }),
        })
    })
    .delete("/:id", ({ params }) => {
        return { deleted: true, id: params.id };
    });

export default memberController;