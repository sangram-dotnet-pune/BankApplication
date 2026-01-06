import { Component, signal } from '@angular/core';
import { ApiClient } from '../../../Service/api-client';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../Interface/User';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

   isRegistered = signal<boolean>(false);
 

  constructor(private authService: ApiClient ) {
   
  }

  registerForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });


  user:User=signal<User>({id:0,name:'',email:'',password:''})();
  onSubmit() {
    console.log('onSubmit called');
    console.log(this.registerForm.valid);
    if (this.registerForm.valid) {
      const { name, email, password } = this.registerForm.value;
      this.authService.register(name, email, password).subscribe(user => {
      this.user = user;
      this.isRegistered.set(true) ;
      console.log('Registration successful:', this.user);
      });
    }
  }
}
