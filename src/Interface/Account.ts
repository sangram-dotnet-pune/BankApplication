import { User } from './User';

export class Account {
  id: number;
  accountNumber: string;
  balance: number;
  userId: number;
 

  constructor(
    id: number = 0,
    accountNumber: string = '',
    balance: number = 0,
    userId: number = 0,
   
  ) {
    this.id = id;
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.userId = userId;
   
  }
}
