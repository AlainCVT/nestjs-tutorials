# Tutorial by [Anson](https://www.youtube.com/@ansonthedev) #4

This project demonstrates a small distributed application composed of an HTTP API gateway and two NestJS microservices:

- `http-api-gateway`: accepts HTTP requests and forwards commands or events through NATS.
- `users-microservice`: manages users and handles user lookup commands.
- `payments-microservice`: creates payments and validates associated users.

The services use NATS for inter-service communication and MySQL with TypeORM for persistence. Docker Compose provides the gateway, microservices, NATS broker, and database.

## Communication flow

- `POST /users` is sent to the users microservice using a request/reply NATS command.
- `GET /users/:id` retrieves a user through a request/reply NATS command.
- `POST /payments` emits a fire-and-forget NATS event. The payments microservice handles the event, asks the users microservice for the referenced user, and creates the payment if the user exists.

## Prerequisites

- Docker and Docker Compose
- pnpm 9 (for running a service outside Docker)

## Configuration

Copy `.env.example` to `.env` and provide MySQL values:

```bash
cp .env.example .env
```

The Compose file requires `DB_HOST`, `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USERNAME`, `MYSQL_PASSWORD`, `MYSQL_TCP_PORT`, and `MYSQL_HOST_PORT`.

## Run with Docker Compose

From this directory:

```bash
docker compose up --build
```

The API gateway is available on `http://localhost:3000`. NATS is exposed on port `4222`.

## Run locally

Install dependencies and run each service from its own directory:

```bash
cd http-api-gateway && pnpm install && pnpm start:dev
cd ../users-microservice && pnpm install && pnpm start:dev
cd ../payments-microservice && pnpm install && pnpm start:dev
```

The services are configured to connect to Docker DNS host `nats`, so running them outside Compose requires an accessible NATS host named or configured as `nats`, or corresponding source configuration changes.

## Tests

Each service provides scripts for unit, end-to-end, watch, and coverage tests:

```bash
pnpm test
pnpm test:e2e
pnpm test:cov
```

## Source

[Nest.js Microservices with NATS, SQL, and Docker](https://www.youtube.com/watch?v=5HlsgPRcm3w)
