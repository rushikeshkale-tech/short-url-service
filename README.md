# Short URL Service

👨‍💻 Author: Rushikesh Kale  
📌 Personal Learning Project  

## Purpose
This is a personal project created for learning backend development and API design.  
The URL Shortening Service converts long URLs into short and shareable links.

GitHub: https://github.com/rushikeshkale-tech  
linkedin: https://www.linkedin.com/in/rushikeshkale-tech

-------------------------------------------------------------------------------------------------------------------------------------------


# ShortLink - Full Stack URL Shortener

## Technologies
- **Backend**: Spring Boot 3, Spring Security (JWT), Spring Data JPA, MySQL.
- **Frontend**: React (Vite), Tailwind CSS, Recharts, Axios.

## Prerequisites
- Java 17+
- Node.js & npm
- MySQL Server (running on port 3306)

## Setup & Run

### 1. Database Setup
Create a MySQL database named `shortlink`:
```sql
CREATE DATABASE shortlink;
```
Configure your username/password in `backend/src/main/resources/application.properties` if different from `root`/`` (empty).

### 2. Backend
Navigate to the `backend` directory:
```bash
cd backend
```
Run the application (Linux/Mac):
```bash
./mvnw spring-boot:run
```
Windows (if mvnw is not executable or available, ensure Maven is installed or use IDE):
```bash
mvn spring-boot:run
```
Or open the project in IntelliJ IDEA / Eclipse and run `ShortLinkApplication`.

Backend runs on `http://localhost:8080`.

### 3. Frontend
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` (or similar).

## Features
- Shorten URLs (Public & Authenticated)
- Custom Aliases
- Analytics (Click charts, location/IP)
- QR Codes
- User Dashboard
- Rate Limiting (Bucket4j)
