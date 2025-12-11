# 🚀 Quick Start Guide

Get the Payment Collection App running on your machine in 5 minutes!

## Prerequisites

- **Node.js 18+**: [Download](https://nodejs.org/)
- **MySQL 8+**: 
  - **macOS**: `brew install mysql`
  - **Windows**: [Download MySQL Installer](https://dev.mysql.com/downloads/installer/)
  - **Linux**: `sudo apt install mysql-server`

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/nandhu-navneeth/Loan_Tracker.git
cd Loan_Tracker
```

---

## Step 2: Start MySQL

### macOS
```bash
brew services start mysql
```

### Windows
Open **MySQL Workbench** or start MySQL from **Services** (Win + R → `services.msc` → MySQL → Start)

### Linux
```bash
sudo systemctl start mysql
```

---

## Step 3: Setup Database

### macOS / Linux
```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS payment_app;"
mysql -u root payment_app < payment-app-backend/src/migrations/001_create_tables.sql
mysql -u root payment_app < payment-app-backend/src/seeds/seed.sql
```

### Windows (PowerShell or MySQL Workbench)
```sql
-- Open MySQL Workbench or MySQL command line and run:
CREATE DATABASE IF NOT EXISTS payment_app;
USE payment_app;
-- Then copy and run the SQL from:
-- payment-app-backend/src/migrations/001_create_tables.sql
-- payment-app-backend/src/seeds/seed.sql
```

Or using MySQL command line (if added to PATH):
```cmd
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS payment_app;"
mysql -u root -p payment_app < payment-app-backend\src\migrations\001_create_tables.sql
mysql -u root -p payment_app < payment-app-backend\src\seeds\seed.sql
```

> **Note**: On Windows, if MySQL has a password, add `-p` flag and enter password when prompted.

---

## Step 4: Run Backend (Terminal 1)

```bash
cd payment-app-backend
npm install
npm run dev
```

✅ Backend runs on http://localhost:3000

---

## Step 5: Run Frontend (Terminal 2)

```bash
cd payment-app-frontend
npm install
npm start
```

Then press `w` to open in browser, or scan QR code with Expo Go.

✅ Frontend runs on http://localhost:8081

---

## 🎉 Done!

Open http://localhost:8081 in your browser to use the app!

---

## Troubleshooting

### MySQL connection error?

**macOS:**
```bash
brew services restart mysql
```

**Windows:**
- Open Services (Win + R → `services.msc`)
- Find MySQL → Restart

**Linux:**
```bash
sudo systemctl restart mysql
```

### Port already in use?

**macOS / Linux:**
```bash
lsof -ti:3000 | xargs kill -9
lsof -ti:8081 | xargs kill -9
```

**Windows (PowerShell as Admin):**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Windows MySQL Password
If you set a password during MySQL installation, update the database config:
1. Open `payment-app-backend/src/config/database.js`
2. Change `password: ''` to `password: 'your_password'`
