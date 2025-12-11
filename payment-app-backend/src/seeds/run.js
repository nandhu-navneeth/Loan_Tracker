require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('../config/database');

async function runSeeds() {
  console.log('Running database seeds...');
  
  try {
    const seedFile = path.join(__dirname, 'seed.sql');
    const sql = fs.readFileSync(seedFile, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = sql.split(';').filter(s => s.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        await pool.query(statement);
      }
    }
    
    console.log('✅ Seeds completed successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runSeeds();
