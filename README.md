# NestJS CRUD Project

This project demonstrates the use of NestJS to create multiple CRUD controllers, implementing best practices such as validation, exception filters, CORS, rate limiting, and logging. The application utilizes a serverless database (Neon) and is structured using the modular architecture of NestJS.

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Exception Filters](#exception-filters)
- [Logging](#logging)
- [Rate Limiting](#rate-limiting)
- [CORS](#cors)
- [Serverless Database](#serverless-database)
- [License](#license)

## Project Overview

This project demonstrates a full-fledged CRUD application built using NestJS, implementing modern patterns and features for production-level applications. The project includes:

- **DTOs (Data Transfer Objects)** for structured data validation and transformation.
- **Class-based validations** to ensure the integrity of incoming data.
- **Controllers, Services, and Modules** to manage the application’s business logic.
- **Exception filters** to provide a consistent error response format and improve server-side logging.
- **Rate Limiting** to protect APIs from abuse by limiting the number of requests per client.
- **Server Logs**: Integrated with logs for better observability.
- **CORS**: Configured for cross-origin resource sharing.
- **Neon Serverless Database** for a fast and efficient serverless PostgreSQL database.

## Technologies Used

- **NestJS** - A framework for building efficient, scalable Node.js server-side applications.
- **TypeScript** - A superset of JavaScript that adds static typing.
- **Neon** - A serverless Postgres database.
- **Jest** - A testing framework for unit and integration testing.
- **class-validator** - A library for object validation using decorators.
- **class-transformer** - A library for transforming plain objects into instances of classes.
- **rate-limiter-flexible** - A rate limiting library to protect your API endpoints.
- **cors** - Cross-Origin Resource Sharing middleware for Express.

## Features

- **Multiple CRUD Controllers**: Easily extendable and modular controller structure.
- **DTOs & Validation**: Ensures data integrity with class-validator and class-transformer.
- **Exception Filters**: Custom error handling for better server logs and consistent error responses.
- **Rate Limiting**: Protects APIs from abuse by limiting the number of requests per client.
- **Server Logs**: Integrated with logs for better observability.
- **CORS**: Configured for cross-origin resource sharing.
- **Serverless Database**: Uses Neon for a fast and efficient serverless PostgreSQL database.

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/nestjs-crud-project.git
   cd nestjs-crud-project
   ```

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```
