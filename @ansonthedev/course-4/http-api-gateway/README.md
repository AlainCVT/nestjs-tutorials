# HTTP API Gateway

The HTTP API gateway is the public entry point for this NestJS microservices tutorial. It exposes user and payment endpoints and communicates with the backend microservices over NATS.

## Responsibilities

- Start an HTTP server on port `3000` (or `PORT` if set).
- Expose REST endpoints for users and payments.
- Send request/reply commands to the users microservice.
- Emit payment events to the payments microservice.
- Apply the global NestJS validation pipe.

## Endpoints

| Method | Path | Behavior |
| --- | --- | --- |
| `POST` | `/users` | Sends `{ cmd: 'createUser' }` to the users microservice. |
| `GET` | `/users/:id` | Sends `{ cmd: 'getUserById' }` and returns `404` when no user is found. |
| `POST` | `/payments` | Emits the `createPayment` event for asynchronous processing. |

## Communication

The gateway registers a NATS client with the transport server `nats://nats`.

- User operations use `ClientProxy.send`, so callers receive the microservice response.
- Payment creation uses `ClientProxy.emit`, so the request is delivered as an event rather than awaited.

## Run

From this directory:

```bash
pnpm install
pnpm start:dev
```

Or run the complete stack from the parent course directory:

```bash
docker compose up --build
```

## Scripts

- `pnpm start:dev`: run in watch mode
- `pnpm build`: compile the application
- `pnpm test`: run unit tests
- `pnpm test:e2e`: run end-to-end tests
- `pnpm test:cov`: run coverage tests
- `pnpm lint`: lint source and tests
