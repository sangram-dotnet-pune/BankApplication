import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { LoginResponse, User } from '../Interface/User';
import { map } from 'rxjs/internal/operators/map';
import { Transaction } from '../Interface/Transaction';
import { Account } from '../Interface/Account';
import { of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiClient {

  constructor(private http:HttpClient) {}
  
    login(email: string, password: string): Observable<LoginResponse> {
       return this.http.post<LoginResponse>('https://localhost:7001/api/Auth/login', { email, password });

  }


  userExists(email: string): Observable<boolean> {
    return this.http.get('https://localhost:7001/api/User/' + email).pipe(
      map((res: any) => res.length > 0)
    );
  }

   register(name: string, email: string, password: string): Observable<User> {
   return this.http.post<User>('https://localhost:7001/api/Auth/register', { name, email, password });
  }


  getUserById(userId: number): Observable<User> {
    return this.http.get<User>('https://localhost:7001/api/User/' + userId);
  }

  getAccountByUserId(userId: number): Observable<Account> { 

    return this.http.get<Account>('https://localhost:7001/api/Bank/' + userId);
  }

Deposit(amount: number) {
  return this.http.post(
    'https://localhost:7001/api/Bank/deposit',
    { amount }
  );
}


Withdraw(amount: number) {
  return this.http.post(
    'https://localhost:7001/api/Bank/withdraw',
    { amount }
  );
}



getTransactionHistory(userId: number): Observable<Transaction[]> {
  return this.getAccountByUserId(userId).pipe(
    switchMap((account: Account) => {
      if (!account || !account.accountNumber) {
       
        return of([]);
      }
      return this.http.get<Transaction[]>(
        `https://localhost:7001/api/Bank/transactions/${account.accountNumber}`
      );
    })
  );
}
}