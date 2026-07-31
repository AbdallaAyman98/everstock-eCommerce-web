# Everstock

Everstock is a backend inventory management system built with Spring Boot and MySQL. It provides a scalable foundation for managing products, inventory, and related business operations while following modern backend development practices.

[![Java](https://img.shields.io/badge/Java-21-blue.svg)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8.4-orange.svg)](https://www.mysql.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-Educational-lightgrey.svg)](#license)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Running with Docker](#running-with-docker)
  - [Running Locally](#running-locally)
- [Database](#database)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## Features

- RESTful API built with Spring Boot
- MySQL database
- Dockerized application
- Docker Compose for local development
- Automatic database initialization
- Environment-based configuration
- Layered architecture
- Ready for testing and future microservice expansion

## Tech Stack

| Component | Technology |
|---|---|
| Language | Java 21 |
| Framework | Spring Boot |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL 8.4 |
| Build Tool | Maven |
| Containerization | Docker, Docker Compose |

## Project Structure

```text
src
├── main
│   ├── java
│   │   └── ...
│   └── resources
│       ├── application.properties
│       ├── application-prod.properties
│       └── ...
├── test
└── pom.xml
```

## Prerequisites

Before running the application, ensure you have the following installed:

- Java 21
- Maven 3.9+
- Docker Desktop
- Docker Compose

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd everstock
```

### Running with Docker

Build and start the containers:

```bash
docker compose up --build
```

Run in detached mode:

```bash
docker compose up -d --build
```

Stop the application:

```bash
docker compose down
```

Once started, the application is available at:

```text
http://localhost:8081
```

### Running Locally

To run the application locally without Docker:

```bash
mvn spring-boot:run
```

To package the application:

```bash
mvn clean package
```

To run the generated JAR:

```bash
java -jar target/everstock.jar
```

## Database

The MySQL container is created automatically when Docker Compose starts.

The database is initialized using SQL scripts mounted into the MySQL container, so the schema and seed data are created automatically on first startup.

## Configuration

The production profile relies on environment variables for database connectivity, keeping sensitive information out of the application source code.

| Variable | Description |
|---|---|
| `DB_HOST` | Database host |
| `DB_PORT` | Database port |
| `DB_NAME` | Database name |
| `DB_USERNAME` | Database username |
| `DB_PASSWORD` | Database password |

> Update the variable names above to match those actually referenced in `application-prod.properties`.

## API Reference

The application exposes REST endpoints for inventory management.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/...` | Retrieve resource(s) |
| `POST` | `/api/...` | Create a resource |
| `PUT` | `/api/...` | Update a resource |
| `DELETE` | `/api/...` | Delete a resource |

Update this section as additional endpoints are implemented.

## Roadmap

- [ ] JWT authentication and authorization
- [ ] User management
- [ ] Inventory transactions
- [ ] Product categories
- [ ] Pagination and filtering
- [ ] Swagger/OpenAPI documentation
- [ ] Unit and integration tests
- [ ] CI/CD pipeline
- [ ] Monitoring and logging
- [ ] Kubernetes deployment

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push your branch: `git push origin feature/your-feature-name`.
5. Open a pull request.

Please keep commits focused and use clear, descriptive commit messages.

## License

This project is intended for educational and portfolio purposes.
