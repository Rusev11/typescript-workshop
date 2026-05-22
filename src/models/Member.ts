export class Member {
    private id: string;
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

    getId(): string {
        return this.id;
    }

    setId(id: string): void {
        this.id = id;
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
}
