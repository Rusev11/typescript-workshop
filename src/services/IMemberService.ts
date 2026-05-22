import { Member } from "../models/Member";
import { MemberDto } from "../models/dtos/MemberDto";

export interface IMemberService {
    getAllMembers(): Array<Member>;
    getMemberById(id: number): Member;
    createMember(member: MemberDto): Member;
}