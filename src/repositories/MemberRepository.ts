import { Member } from "../models/Member";
import type { MemberDto } from "../models/dtos/MemberDto";
import db from "../database/db";
import { IMemberRepository } from "./IMemberRepository";

export class MemberRepository implements IMemberRepository {
    getAllMembers(): Array<Member> {
        let members = db.prepare("SELECT * FROM members").all();
        return members;
    }

    getMemberById(id: number): Member {
        let member = db.prepare("SELECT * FROM members WHERE id = ?").get(id);
        return member;
    }

    createMember(memberDto: MemberDto): Member {
        console.log("memberDto" + memberDto);
        let dbResponse = db.prepare("INSERT INTO members (name, email, phone, address) VALUES (?, ?, ?, ?)").run(memberDto.getName(), memberDto.getEmail(), memberDto.getPhone(), memberDto.getAddress());
        console.log("dbResponse" + dbResponse.toString());
        let member = new Member(memberDto.getName(), memberDto.getEmail(), memberDto.getPhone(), memberDto.getAddress());
        console.log(dbResponse.lastInsertRowid);
        member.setId(dbResponse.lastInsertRowid.toString());
        return member;
    }
}