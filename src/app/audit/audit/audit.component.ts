import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AuditRaw {
  id: number;
  action: string;
  employeeId: number;
  details: string;
  time: string;
}

interface AuditParsedDetails {
  id: string;
  name: string;
  email: string;
  salary: string;
  [key: string]: string;

}

interface AuditChange {
  field: string;
  oldValue: string;
  newValue: string;
}

interface AuditProcessed {
  id: number;
  action: string;
  employeeId: number;
  parsedDetails: AuditParsedDetails;
  changes: AuditChange[];
  editCount: number;
  formattedTime: string;
}

interface EmployeeAuditBlock {
  employeeId: string;
  auditList: AuditProcessed[];
}


@Component({
  selector: 'app-audit',
  imports: [CommonModule, FormsModule],
  templateUrl: './audit.component.html',
  styleUrls: ['./audit.component.css']
})
export class AuditComponent implements OnInit {

  audits: AuditRaw[] = [];
  processedAudits: EmployeeAuditBlock[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.loadAllAudits();
  }

  loadAllAudits() {
    this.http.get<AuditRaw[]>("http://localhost:8080/audit/all")
      .subscribe(res => {
        this.audits = res;
        this.processAudits();
      });
  }

  processAudits() {
    const grouped: Record<string, AuditRaw[]> = {};

    this.audits.forEach(a => {
      const key = String(a.employeeId);
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(a);
    });

    this.processedAudits = Object.keys(grouped).map(empId => {
      const history = grouped[empId];

      history.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

      let editCount = 0;
      const processed: AuditProcessed[] = [];

      for (let i = 0; i < history.length; i++) {
        const curr = history[i];
        const prev = history[i - 1];

        const currDetails = this.parseDetails(curr.details);
        const prevDetails = prev ? this.parseDetails(prev.details) : null;

        let changes: AuditChange[] = [];

        if (prevDetails) {
          changes = this.getChanges(prevDetails, currDetails);
        }

        if (curr.action === "UPDATE") {
          editCount++;
        }

        processed.push({
          id: curr.id,
          action: curr.action,
          employeeId: curr.employeeId,
          parsedDetails: currDetails,
          changes,
          editCount,
          formattedTime: new Date(curr.time).toLocaleString("en-IN")
        });
      }

      return {
        employeeId: empId,
        auditList: processed
      };
    });
  }

  parseDetails(str: string): AuditParsedDetails {
    const obj: any = {};
    str.replace("Employee(", "")
      .replace(")", "")
      .split(", ")
      .forEach(pair => {
        const [key, value] = pair.split("=");
        obj[key] = value;
      });

    return obj as AuditParsedDetails;
  }

  getChanges(prev: AuditParsedDetails, curr: AuditParsedDetails): AuditChange[] {
    const diffs: AuditChange[] = [];

    Object.keys(curr).forEach(key => {
      if (prev[key] !== curr[key]) {
        diffs.push({
          field: key,
          oldValue: prev[key],
          newValue: curr[key]
        });
      }
    });

    return diffs;
  }

}
