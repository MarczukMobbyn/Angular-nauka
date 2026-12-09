package com.MarczukMobbyn.employeemanager.repo;

import com.MarczukMobbyn.employeemanager.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepo extends JpaRepository<Employee, Long> {
}
