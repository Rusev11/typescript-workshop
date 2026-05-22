# TypeScript Workshop – Library API

Simple REST API for managing **members**, **books**, and **book issues**.

### Tech stack
- **Runtime**: Bun
- **HTTP framework**: Elysia
- **Database**: SQLite (via `bun:sqlite`)

### Prerequisites
- **Bun** installed (`bun --version`)

### Setup
Install dependencies:

```bash
bun install
```

### Run the server
From the project root:

```bash
bun src/App.ts
```

Server starts on **`http://localhost:3000`** (see `src/config/config.ts`).

### Database
On startup the app creates (if missing) a SQLite file named **`library.db`** in the project root and ensures these tables exist:
- `members`
- `books`
- `book_issues`

To reset local data, stop the server and delete `library.db`, then start again.

### API quick test
Health:

```bash
curl http://localhost:3000/
```

Create a member:

```bash
curl -X POST http://localhost:3000/members \
  -H "content-type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"12345678","address":"Sofia, BG"}'
```

Create a book:

```bash
curl -X POST http://localhost:3000/books \
  -H "content-type: application/json" \
  -d '{"title":"Clean Code","subject":"Software craftsmanship","author":"Robert C. Martin","language":"EN"}'
```

Issue a book (creates a record in `book_issues`):

```bash
curl -X POST http://localhost:3000/issues \
  -H "content-type: application/json" \
  -d '{"memberId":1,"bookId":1}'
```

List issues:

```bash
curl http://localhost:3000/issues
```

List member issues:

```bash
curl http://localhost:3000/members/1/issues
```

### Business rules (issuing)
- A member can have **max 3 active issues**.
- A book can be **issued only once** at a time.
- You **cannot issue** a book for a `memberId` / `bookId` that **doesn’t exist** in the database.

