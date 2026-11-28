# 📋 Leave Management System

A role-based Leave Management REST API built with **Spring Boot 3** and **JWT authentication** 🔐.
Employees can apply for leave and track their requests; managers can review, approve, or reject them.

---

## ✨ Features

- 🔑 JWT-based stateless authentication (register / login)
- 👥 Role-based access control: `EMPLOYEE` and `MANAGER`
- 📝 Employees can apply for leave and view their own requests
- ✅ Managers can view all requests and approve / reject them
- 🔒 BCrypt password hashing
- ⚠️ Global exception handling with clean JSON error responses
- 🌐 CORS configured for React frontend (localhost:5173 / :3000)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| 💻 Language | Java 17 |
| 🚀 Framework | Spring Boot 3 |
| 🛡️ Security | Spring Security + JJWT |
| 🗄️ Persistence | Spring Data JPA + MySQL |
| 📦 Build | Maven |
| 🧰 Utilities | Lombok |

---

## 🚀 Getting Started

### 📌 Prerequisites
- ☕ Java 17+
- 📦 Maven
- 🐬 MySQL

### 1️⃣ Clone the repo
```bash
git clone https://github.com/inikakumar/leave-management.git
cd leave-management
```

### 2️⃣ Configure the database
Create a MySQL database and update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/leave_management
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update

app.jwt.secret=YOUR_LONG_RANDOM_SECRET_AT_LEAST_32_CHARS
app.jwt.expiration-ms=3600000
```

### 3️⃣ Run the app
```bash
mvn spring-boot:run
```

The API will start at `http://localhost:8080` 🌍.

---

## 🔌 API Endpoints

### 🔓 Auth (public)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new employee |
| POST | `/api/auth/login` | Login and receive a JWT |

### 📝 Leave — Employee
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/leaves` | Apply for leave |
| GET | `/api/leaves/my` | View my leave requests |

### 👔 Leave — Manager
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/leaves` | View all leave requests |
| PATCH | `/api/leaves/{id}/approve` | Approve a request |
| PATCH | `/api/leaves/{id}/reject` | Reject a request |

---

## 🔐 Authentication Flow

1. **Register / Login** → receive a JWT 🎫
2. Send the token on every protected request:

```
Authorization: Bearer <token>
```

3. `JwtAuthFilter` verifies the token, loads the user, and sets the authentication in the security context.
4. Role checks (`hasRole("EMPLOYEE")` / `hasRole("MANAGER")`) enforce access.

---

## 📬 Example Request

**Register**
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john",
  "password": "pass123"
}
```

**Response**
```json
201 Created
{ "token": "eyJhbGci..." }
```

---

## 📂 Project Structure

```
src/main/java/com/inika/leave_management
├── config/          # SecurityConfig, CORS
├── security/        # JwtService, JwtAuthFilter, entry point, handlers
├── controller/      # AuthController, LeaveController
├── service/         # AuthService, LeaveService
├── repository/      # JPA repositories
├── entity/          # User, Leave
├── dto/             # Request / Response records
└── exception/       # GlobalExceptionHandler, custom exceptions
```

---

## 👩‍💻 Author

**Inika**
- 🐙 GitHub: [@inikakumar](https://github.com/inikakumar)
