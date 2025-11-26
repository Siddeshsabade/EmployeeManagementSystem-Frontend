import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-edit',
  imports: [FormsModule, RouterLink],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.css'
})
export class EmployeeEditComponent implements OnInit {

  id!: number;
  employee: any = {};

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.load();
  }

  load() {
    this.http.get("http://localhost:8080/employee/" + this.id)
      .subscribe(res => this.employee = res);
  }

  update() {
    this.http.put("http://localhost:8080/employee/" + this.id, this.employee)
      .subscribe(() => this.router.navigate(['/employees']));
  }
}