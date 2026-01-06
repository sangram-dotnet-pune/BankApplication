export class User {
    id: number;
    name: string;
    email: string;
    password: string;

    constructor(id: number, name: string, email: string, password: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }
}


export class LoginResponse {
    token: string;
    expires: Date;
    userId: number;
    name: string;
    email: string;

    constructor(token: string, expires: Date, userId: number, name: string, email: string) {
        this.token = token;
        this.expires = expires;
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
}