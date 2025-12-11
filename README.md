# Payment Collection App

A full-stack application for managing personal loan EMI payments.

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React Native + Expo |
| **Backend** | Node.js + Express |
| **Database** | MySQL |

## 📁 Project Structure

```
├── payment-app-backend/    # REST API (Node.js + Express + MySQL)
└── payment-app-frontend/   # Mobile/Web App (React Native + Expo)
```

## ⚡ Quick Start

### Prerequisites

- Node.js 18+
- MySQL 8+ (install with `brew install mysql`)

### 1. Start MySQL

```bash
brew services start mysql
```

### 2. Create Database

```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS payment_app;"
```

### 3. Start Backend (Terminal 1)

```bash
cd payment-app-backend
npm install
mysql -u root payment_app < src/migrations/001_create_tables.sql
mysql -u root payment_app < src/seeds/seed.sql
npm run dev
```

Server runs on http://localhost:3000

### 4. Start Frontend (Terminal 2)

```bash
cd payment-app-frontend
npm install
npm start
```

Then press `w` for web or scan QR with Expo Go.

App runs on http://localhost:8081

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers` | Get all loan details |
| GET | `/customers/:account_number` | Get specific customer |
| POST | `/payments` | Make EMI payment |
| GET | `/payments/:account_number` | Payment history |

## 📱 Features

- ✅ View customer loan details
- ✅ Make EMI payments
- ✅ Payment confirmation with receipt
- ✅ Payment history tracking
- ✅ MySQL database storage

## 📄 License

ISC
