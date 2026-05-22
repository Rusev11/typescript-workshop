export class MemberDto {
    private name: string;
    private email: string;
    private phone: string;
    private address: string;
    constructor(name: string, email: string, phone: string, address: string) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.address = address;
    }
    getName(): string {
        return this.name;
    }
    getEmail(): string {
        return this.email;
    }
    getPhone(): string {
        return this.phone;
    }
    getAddress(): string {
        return this.address;
    }
    setName(name: string): void {
        this.name = name;
    }
    setEmail(email: string): void {
        this.email = email;
    }
    setPhone(phone: string): void {
        this.phone = phone;
    }
    setAddress(address: string): void {
        this.address = address;
    }
}
