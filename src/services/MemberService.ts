import { MemberDto } from "../models/dtos/MemberDto";
import { Member } from "../models/Member";
import { IMemberService } from "./IMemberService";
import { IMemberRepository } from "../repositories/IMemberRepository";

export class MemberService implements IMemberService {
    private memberRepository: IMemberRepository;
    constructor(memberRepository: IMemberRepository) {
        this.memberRepository = memberRepository;
    }
    getAllMembers(): Array<Member> {
        return this.memberRepository.getAllMembers();
    }
    getMemberById(id: number): Member {
        return this.memberRepository.getMemberById(id);
    }
    createMember(member: MemberDto): Member {
        console.log("member" + member.getName());
        return this.memberRepository.createMember(member);
    }
}