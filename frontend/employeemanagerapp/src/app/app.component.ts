import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { EmployeeService } from './employee.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  public employees: Employee[] = [];
  public editEmployee: Employee = this.createEmptyEmployee();
  public deleteEmployee: Employee = this.createEmptyEmployee();

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.getEmployees();
  }

  public getEmployees(): void {
    this.employeeService.getEmployees().subscribe(
      (response: Employee[]) => {
        this.employees = response;
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );
  }

  public onAddEmployee(addForm: NgForm): void {
    if (addForm.invalid) {
      return;
    }

    const employee: Omit<Employee, 'id' | 'employeeCode'> = addForm.value;

    this.employeeService.addEmployee(employee).subscribe({
      next: () => {
        addForm.resetForm();
        document.getElementById('closeAddEmployeeModal')?.click();
        this.getEmployees();
      },
      error: (error: HttpErrorResponse) => alert(error.message)
    });
  }

  public onUpdateEmployee(updateForm: NgForm): void {
    if (updateForm.invalid) {
      return;
    }

    this.employeeService.updateEmployee(this.editEmployee).subscribe({
      next: () => {
        updateForm.resetForm();
        document.getElementById('closeUpdateEmployeeModal')?.click();
        this.getEmployees();
      },
      error: (error: HttpErrorResponse) => alert(error.message)
    });
  }

  public onDeleteEmployee(): void {
    this.employeeService.deleteEmployee(this.deleteEmployee.id).subscribe({
      next: () => {
        document.getElementById('closeDeleteEmployeeModal')?.click();
        this.getEmployees();
      },
      error: (error: HttpErrorResponse) => alert(error.message)
    });
  }

  public onOpenModal(employee: Employee | null, mode: string): void {
    if (mode === 'edit' && employee) {
      this.editEmployee = { ...employee };
    }
    if (mode === 'delete' && employee) {
      this.deleteEmployee = { ...employee };
    }

    const container = document.getElementById('main_container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-toggle', 'modal'); 
    if (mode === 'add') {
      button.setAttribute('data-target', '#addEmployeeModal');
    }
    if (mode === 'edit') {
      button.setAttribute('data-target', '#updateEmployeeModal');
    }
    if (mode === 'delete') {
      button.setAttribute('data-target', '#deleteEmployeeModal');
    } 
    container?.appendChild(button);
    button.click();
  }

  private createEmptyEmployee(): Employee {
    return {
      id: 0,
      name: '',
      email: '',
      jobTitle: '',
      phone: '',
      imageUrl: '',
      employeeCode: ''
    };
  }
}
