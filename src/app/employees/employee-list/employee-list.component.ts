import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.http.get("http://localhost:8080/employee")
      .subscribe((res: any) => this.employees = res);
  }

  delete(id: number) {
    this.http.delete("http://localhost:8080/employee/" + id)
      .subscribe(() => this.load());
  }
}