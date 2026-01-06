export class Transaction {
    id: number;
    type: string; // Debit / Credit
    amount: number;
    date: Date;
    accountNumber: string;

    constructor(id: number, type: string, amount: number, date: Date, accountNumber: string) {
        this.id = id;
        this.type = type;
        this.amount = amount;
        this.date = date;
        this.accountNumber = accountNumber;
    }
}