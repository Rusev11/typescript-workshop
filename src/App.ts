import {Elysia} from "elysia";
import {memberController} from "./controllers/MemberController";
import {config} from "./config/config";
import {bookController} from "./controllers/BookController";
import { bookIssueController } from "./controllers/BookIssueController";

const app = new Elysia()
    .get("/", () => "OK")
    .use(memberController)
    .use(bookController)
    .use(bookIssueController)
    .listen(config.port, () => {
        console.log(`Server running on http://localhost:${config.port}`);
    });
