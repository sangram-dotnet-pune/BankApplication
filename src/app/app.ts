import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Login } from './Auth/login/login';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Login,RouterLink,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  constructor(private router:Router){}
isLoggedIn(): boolean {
  return !!localStorage.getItem('authToken');
}

logout() {
  localStorage.removeItem('authToken');
  this.router.navigate(['/login']);
}

}
