import { Elysia, t } from "elysia";
import { BookIssue } from "../models/BookIssue";
import { BookIssueService } from "../services/BookIssueService";
import { IBookIssueService } from "../services/IBookIssueService";
import { BookIssueRepository } from "../repositories/BookIssueRepository";
import { IBookIssueRepository } from "../repositories/IBookIssueRepository";
import { Mapper } from "../utils/mapper";

const issueRepository: IBookIssueRepository = new BookIssueRepository();
const issueService: IBookIssueService = new BookIssueService(issueRepository);

export const bookIssueController = new Elysia({ prefix: "/issues" })
    .get("/", (): Array<BookIssue> => {
        return issueService.getAllIssues();
    })
    .post("/", ({ body }) => {
        try {
            const issue = issueService.createIssue(Mapper.mapBodyToBookIssueDto(body));
            return Response.json(issue);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to create issue";
            return Response.json({ error: message }, { status: 400 });
        }
    }, {
        body: t.Object({
            memberId: t.Number(),
            bookId: t.Number(),
            issueDate: t.Optional(t.String()),
        }),
    })
    .delete("/:issueId", ({ params }) => {
        const deleted = issueService.deleteIssueById(params.issueId);
        return { deleted };
    }, {
        params: t.Object({
            issueId: t.Number(),
        }),
    });

export default bookIssueController;
