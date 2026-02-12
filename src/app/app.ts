import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DashboardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  isLogin = true;
  isLoggedIn = false;

  loginForm: FormGroup;
  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required],
      phone: ['', Validators.required],
      gender: ['', Validators.required],
      terms: [false, Validators.requiredTrue]
    });
  }

  toggleForm() {
    this.isLogin = !this.isLogin;
  }

  
  register() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const newUser = this.registerForm.value;

    const exists = users.find((u: any) => u.email === newUser.email);

    if (exists) {
      alert('User already registered with this email');
      return;
    }

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration Successful');
    this.registerForm.reset();
    this.isLogin = true;
  }

  
  login() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const loginData = this.loginForm.value;

    const validUser = users.find(
      (u: any) =>
        u.email === loginData.email &&
        u.password === loginData.password
    );

    if (validUser) {
      alert('Login Successful');
      this.isLoggedIn = true;
    } else {
      alert('Invalid Email or Password');
    }
  }

  
  onLogout() {
    this.isLoggedIn = false;
    this.loginForm.reset();
  }
}
