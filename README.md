# Aether LMS - Full-Stack Learning Management System

Aether LMS is a conceptual, full-stack web application designed using **Spring Boot 3.x**, **MySQL 8.x**, and a **Vanilla HTML5/CSS3/JavaScript** frontend client served statically from the backend.

---

## 🛠️ Technology Stack
- **Backend Framework**: Java 17+, Spring Boot 3.x (Spring Web, Spring Data JPA, Spring Security)
- **Database Engine**: MySQL 8.x
- **Build Management**: Maven 3.x
- **Auth Scheme**: JWT Stateless Authentication (BCrypt Password Hashing)
- **Frontend Layer**: Vanilla JavaScript (Fetch API + SessionStorage token binding) & CSS3 responsive stylesheet layouts.

---

## ⚙️ Configuration & Prerequisites

### 1. Database Connection
Ensure MySQL is running on `localhost:3306`. The application is preconfigured with the credentials discovered on your environment:
- **Database**: `lms_db` (Created automatically if not existing)
- **Username**: `root`
- **Password**: `123456789`

Configurations are defined inside [application.properties](src/main/resources/application.properties).

---

## 🚀 How to Run the App

1. **Compile & Package**:
   ```bash
   mvn clean package
   ```

2. **Launch Spring Boot App**:
   ```bash
   mvn spring-boot:run
   ```

3. **Explore in Browser**:
   Navigate to **[http://localhost:8080](http://localhost:8080)**. The static pages are automatically served from the class resources.

---

## 👤 Default Seed Users

Three test accounts are pre-seeded in the database via [data.sql](src/main/resources/data.sql) for demonstration:

| Username | Role | Password |
|---|---|---|
| `student_alex` | **STUDENT** | `password` |
| `instructor_sarah` | **INSTRUCTOR** | `password` |
| `admin_chief` | **ADMIN** | `password` |

---

## 🗺️ Mapped REST API Endpoints

- **Authentication**: `/api/auth/login` (Returns JWT), `/api/auth/register`
- **User Records**: `/api/users`, `/api/users/{id}/promote`
- **Curriculums**: `/api/courses` (GET/POST), `/api/courses/{courseId}/modules` (GET), `/api/lessons` (POST)
- **Assessments**: `/api/quizzes/module/{moduleId}`, `/api/quizzes/submit` (Grading Engine)
- **Registries**: `/api/enrollments`, `/api/enrollments/progress`
- **Forums**: `/api/forum/course/{courseId}`, `/api/forum/threads`, `/api/forum/replies`
- **Direct Messaging**: `/api/messages/groups`, `/api/messages/send`
