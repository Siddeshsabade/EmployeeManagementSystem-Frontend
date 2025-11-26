import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './employee-add.component.html',
  styleUrl: './employee-add.component.css'
})
export class EmployeeAddComponent {

  employee = {
    name: "",
    email: "",
    salary: 0
  };

  existingEmails: string[] = [];

  constructor(private http: HttpClient, private router: Router) {
    this.http.get<any[]>("http://localhost:8080/employee").subscribe(res => {
      this.existingEmails = res.map(emp => emp.email);
    });
  }

  save() {
    if (this.existingEmails.includes(this.employee.email)) {
      alert("Email already exists! Please use a different email.");
      return;
    }

    this.http.post("http://localhost:8080/employee", this.employee)
      .subscribe(() => this.router.navigate(['/employees']));
  }

}
