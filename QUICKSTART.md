# 🚀 Quick Start Guide

Get the Payment Collection App running on your machine in 5 minutes!

## Prerequisites

- **Node.js 18+**: [Download](https://nodejs.org/)
- **MySQL 8+**: Install with `brew install mysql` (macOS)

## Step 1: Clone the Repository

```bash
git clone https://github.com/nandhu-navneeth/Loan_Tracker.git
cd Loan_Tracker
```

## Step 2: Start MySQL

```bash
brew services start mysql
```

## Step 3: Setup Database

```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS payment_app;"
mysql -u root payment_app < payment-app-backend/src/migrations/001_create_tables.sql
mysql -u root payment_app < payment-app-backend/src/seeds/seed.sql
```

## Step 4: Run Backend (Terminal 1)

```bash
cd payment-app-backend
npm install
npm run dev
```

✅ Backend runs on http://localhost:3000

## Step 5: Run Frontend (Terminal 2)

```bash
cd payment-app-frontend
npm install
npm start
```

Then press `w` to open in browser, or scan QR code with Expo Go.

✅ Frontend runs on http://localhost:8081

## 🎉 Done!

Open http://localhost:8081 in your browser to use the app!

---

## Troubleshooting

**MySQL connection error?**
```bash
brew services restart mysql
```

**Port already in use?**
```bash
lsof -ti:3000 | xargs kill -9
lsof -ti:8081 | xargs kill -9
```
