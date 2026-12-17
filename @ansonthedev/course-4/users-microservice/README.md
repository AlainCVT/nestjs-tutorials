# Users Microservice

The users microservice handles user commands received over NATS and stores user data in MySQL through TypeORM.

## Responsibilities

- Handle `{ cmd: 'createUser' }` to create and persist a user.
- Handle `{ cmd: 'getUserById' }` to look up a user by ID.
- Subscribe to the `paymentCreated` event.
- Connect to MySQL using environment-based configuration.

## Data model

The application includes `User` and `Payment` entities. Schema synchronization is enabled by TypeORM for this tutorial; `synchronize: true` is not recommended for production use.

## Configuration

The service requires:

- `DB_HOST`
- `MYSQL_TCP_PORT`
- `MYSQL_DATABASE`
- `MYSQL_USERNAME`
- `MYSQL_PASSWORD`

Configuration is loaded from `.env` files and Docker Compose environment variables.

## Run

From this directory:

```bash
pnpm install
pnpm start:dev
```

The microservice connects to NATS at `nats://nats`. For the complete stack, run Docker Compose from the parent course directory:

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
