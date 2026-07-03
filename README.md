# Employee Management System

A full-stack Employee Management System built using **Spring Boot, MySQL, HTML, CSS, and JavaScript**. The application provides employee management features with a modern dashboard, analytics, responsive interface, and RESTful API integration.

---

## Features

- Employee CRUD Operations
- Search Employee by Name
- Dashboard with Employee Statistics
- Analytics Dashboard with Charts
- Add, Edit and Delete Employee
- Responsive User Interface
- DTO Architecture
- Global Exception Handling
- Input Validation
- RESTful APIs
- MySQL Database Integration
- Settings Page with Dark Mode

---

## Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- MySQL
- Maven
- Hibernate

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Chart.js
- Font Awesome

### Tools
- IntelliJ IDEA
- Postman
- MySQL Workbench
- Git
- GitHub

---

## Project Structure

```
Employee-Management-System
│
├── src
│   ├── main
│   │   ├── java
│   │   ├── resources
│   │   │   ├── static
│   │   │   └── application.properties
│   │
│   └── test
│
├── pom.xml
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /employees | Create Employee |
| GET | /employees | Get All Employees |
| GET | /employees/{id} | Get Employee by ID |
| GET | /employees/search?name=value | Search Employee |
| PUT | /employees/{id} | Update Employee |
| DELETE | /employees/{id} | Delete Employee |

---

## Screenshots

> Add screenshots here after running the project.

- Dashboard
- Employee List
- Add Employee
- Edit Employee
- Analytics
- Settings

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Dhushyanth-07/employee-management-system.git
```

### Navigate to Project

```bash
cd employee-management-system
```

### Configure Database

Create a MySQL database.

```sql
CREATE DATABASE employee_db;
```

Update the following file:

```
src/main/resources/application.properties
```

Set your MySQL username and password.

### Run the Project

```bash
mvn spring-boot:run
```

Open:

```
http://localhost:8080/dashboard.html
```

---

## Future Enhancements

- JWT Authentication
- Role-Based Authorization
- Pagination & Sorting
- Export Employee Data (CSV / Excel)
- Docker Deployment
- Cloud Deployment

---

## Author

**Dhushyanth J**

GitHub:
https://github.com/Dhushyanth-07

---

## License

This project is intended for educational and portfolio purposes.
