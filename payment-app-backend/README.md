# Payment Collection App - Backend API

A RESTful API for managing personal loan payments built with Node.js, Express, and MySQL.

## Features

- View all customer loan details
- Make EMI payments
- View payment history

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Testing**: Jest + Supertest

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API info |
| GET | `/health` | Health check |
| GET | `/customers` | Get all customers |
| GET | `/customers/:account_number` | Get specific customer |
| POST | `/payments` | Make a payment |
| GET | `/payments/:account_number` | Get payment history |

## Setup

### Prerequisites

- Node.js 18+
- MySQL 8+ (`brew install mysql && brew services start mysql`)

### Installation

```bash
# Install dependencies
npm install

# Create database
mysql -u root -e "CREATE DATABASE IF NOT EXISTS payment_app;"

# Run migrations
mysql -u root payment_app < src/migrations/001_create_tables.sql

# Seed sample data
mysql -u root payment_app < src/seeds/seed.sql
```

### Running

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

Server starts on http://localhost:3000

### Testing

```bash
npm test
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DB_HOST | Database host | 127.0.0.1 |
| DB_PORT | Database port | 3306 |
| DB_NAME | Database name | payment_app |
| DB_USER | Database user | root |
| DB_PASSWORD | Database password | (empty) |

## Project Structure

```
payment-app-backend/
├── src/
│   ├── config/
│   │   └── database.js      # MySQL connection
│   ├── models/
│   │   ├── Customer.js      # Customer queries
│   │   └── Payment.js       # Payment queries
│   ├── routes/
│   │   ├── customers.js     # Customer endpoints
│   │   └── payments.js      # Payment endpoints
│   ├── migrations/
│   │   └── 001_create_tables.sql
│   ├── seeds/
│   │   └── seed.sql
│   └── index.js             # Express server
├── .github/
│   └── workflows/
│       └── backend.yml      # CI/CD pipeline
├── package.json
└── README.md
```

## License

ISC
