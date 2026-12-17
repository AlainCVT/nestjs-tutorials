# Payments Microservice

The payments microservice listens for payment events over NATS and persists payments in MySQL through TypeORM.

## Responsibilities

- Subscribe to the `createPayment` NATS event.
- Request the referenced user from the users microservice using `{ cmd: 'getUserById' }`.
- Create a payment associated with the user when the user exists.
- Emit `paymentCreated` after a payment is saved.
- Connect to MySQL using environment-based configuration.

## Data model

The application includes `Payment` and `User` entities. Schema synchronization is enabled by TypeORM for this tutorial; `synchronize: true` is not recommended for production use.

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
