import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../../Interface/User';
import { ApiClient } from '../../../Service/api-client';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Transaction } from '../../../Interface/Transaction';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Account } from '../../../Interface/Account';

@Component({
  selector: 'app-dash-board',
  imports: [DatePipe,CurrencyPipe,CommonModule],
  templateUrl: './dash-board.html',
  styleUrl: './dash-board.css',
})
export class DashBoard implements OnInit {
 
  User = signal<User>({id:0,name:'',email:'',password:''});
  isSuccessful = signal(false);
  transactionAttempted = signal(false);
  userId: number; 
  account=signal<Account>( {
    id : 0,
    accountNumber : '',
    balance: 0,
    userId : 0
  });
  transactions = signal<Transaction[]>([]);
 
  constructor(private client:ApiClient,private route :ActivatedRoute,private router:Router,private Client:ApiClient) {
   
   this.userId=0
  }
  ngOnInit(): void {
     this.userId = this.route.snapshot.paramMap.get('userId')? Number(this.route.snapshot.paramMap.get('userId')):0;
   
    console.log('UserId in Dashboard:', this.userId);
    this.Client.getUserById(Number(this.userId)).subscribe(user=>{
      this.User.set(user);
    
    });

     this.Client.getAccountByUserId(this.userId).subscribe(account=>{
           this.account.set(account);
      });
     this.Client.getTransactionHistory(this.userId).subscribe(transactions=>{
        this.transactions.set(transactions);
        console.log(this.transactions());
      });
  }

  

  logout(){
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }
deposit(value: number) {
  this.Client.Deposit(value).subscribe(
    (res: any) => {
      console.log('Deposit successful:', res);

      if (res && res.success === true) {
        this.isSuccessful.set(true);
        this.transactionAttempted.set(true);
      }
    },
    (err: any) => {
      console.error('Deposit failed', err);
    }
  );
}


Withdraw(value: number) {
  this.Client.Withdraw(value).subscribe(
    (res: any) => {
      console.log('Withdrawal successful:', res); 

      if (res && res.success === true) {
        this.transactionAttempted.set(true);
        this.isSuccessful.set(true);
      }
    },
    (err: any) => {
      console.error('Withdrawal failed', err);
    }
  );
}




trackById(index: number, item: Transaction) {
  return item.id;
}




}