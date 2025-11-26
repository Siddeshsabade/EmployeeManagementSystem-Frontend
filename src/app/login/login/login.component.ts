import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = "";
  password = "";

  role = "USER";

  isSignup = false;

  errorMsg = "";

  constructor(private http: HttpClient, private router: Router) { }



  login() {
    const loginData = {
      email: this.email,
      password: this.password
    };

    this.http.post("http://localhost:8080/users/login", loginData)
      .subscribe(
        (res: any) => {
          localStorage.setItem("email", res.email);
          localStorage.setItem("role", res.role);

          if (res.role === "ADMIN") {
            this.router.navigate(['/audit']);
          } else {
            this.router.navigate(['/employees']);
          }
        },
        _ => {
          this.errorMsg = "Invalid email or password";
          alert(this.errorMsg);
        }
      );
  }



  signup() {
    const body = {
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.http.post("http://localhost:8080/users/signup", body)
      .subscribe(
        () => {
          alert("Signup successful! Please login.");
          this.isSignup = false;
        },
        _ => alert("Signup failed. Try again.")
      );
  }
}
