import {Database} from "bun:sqlite"
import {config} from "../config/config"

const db = new Database(config.dbName)

db.exec(`CREATE TABLE IF NOT EXISTS members
(
    id
    INTEGER
    PRIMARY
    KEY
    AUTOINCREMENT,
    name
    TEXT
    NOT
    NULL,
    email
    TEXT
    NOT
    NULL,
    phone
    TEXT
    NOT
    NULL,
    address
    TEXT
    NOT
    NULL,
    CHECK (
    length
         (
    name
         ) >= 3),
    CHECK
         (
             length
         (
             phone
         ) >= 8),
    CHECK
         (
             length
         (
             address
         ) >= 5),
    CHECK
         (
             instr
         (
             email,
             '@'
         ) > 1 AND instr
         (
             substr(
             email,
             instr
         (
             email,
             '@'
         ) + 1), '.') > 1)
    );`)

db.exec(`CREATE TABLE IF NOT EXISTS books
(
    id
    INTEGER
    PRIMARY
    KEY
    AUTOINCREMENT,
    title
    TEXT
    NOT
    NULL,
    subject
    TEXT
    NOT
    NULL,
    author
    TEXT
    NOT
    NULL,
    language
    TEXT
    NOT
    NULL,
    CHECK (
    length
         (
    title
         ) >= 2),
    CHECK
         (
             length
         (
             subject
         ) >= 2),
    CHECK
         (
             length
         (
             author
         ) >= 3)
    );`)

db.exec(`CREATE TABLE IF NOT EXISTS book_issues
(
    id
    INTEGER
    PRIMARY
    KEY
    AUTOINCREMENT,
    memberId
    INTEGER
    NOT
    NULL,
    bookId
    INTEGER
    NOT
    NULL
    UNIQUE,
    issueDate
    DATETIME
    NOT
    NULL,
    FOREIGN
    KEY
         (
    memberId
         ) REFERENCES members
         (
             id
         ) ON DELETE CASCADE
           ON UPDATE NO ACTION,
    FOREIGN KEY
         (
             bookId
         ) REFERENCES books
         (
             id
         )
           ON DELETE CASCADE
           ON UPDATE NO ACTION
    );`)

export default db