# 🛠 Microservices Architecture with Docker, MongoDB & Nginx

This project implements a **microservices architecture** using **Docker**, **MongoDB**, and **Nginx** to unify multiple services under a single entry point. The setup ensures easy deployment, scalability, and maintainability for each service while managing routing through Nginx.

---

## 🚀 Features

* **Microservice Architecture** – Separate services for better modularity.
* **Dockerized Setup** – Each service runs in its own container.
* **MongoDB Integration** – Dedicated databases for each service.
* **Nginx Reverse Proxy** – Routes all services through a single port.

---

## 📂 Services

* **Task Service** – Manages task creation and updates.
* **Notification Service** – Sends notifications when tasks are created.
* **User Service** – (Optional example) Handles user-related operations.

---

## 🏗 Tech Stack

* **Backend**: Node.js (Express.js)
* **Database**: MongoDB (Dockerized)
* **Reverse Proxy**: Nginx
* **Containerization**: Docker, Docker Compose

---

## 📦 Project Structure

```
project-root/
│
├── task-service/           # Handles task CRUD
├── notification-service/   # Sends task notifications
├── user-service/          # (Example) Handles user
├── nginx/                  # Nginx configuration files
└── docker-compose.yml      # Docker orchestration file
```

---

## ⚙️ Setup & Run

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd project-root
```

### 2️⃣ Start All Services with Docker Compose

```bash
docker-compose up --build
```

### 3️⃣ Access the Application

* **All services via Nginx**: `http://localhost`
* **Task Service**: `http://localhost/api/task`
* **User Service**: `http://localhost/api/user`

---


## 📜 License

This project is licensed under the **MIT License**.

