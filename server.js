import express from 'express';
import pg from 'pg';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static files from the 'dist' directory
app.use(express.static(path.join(__dirname, 'dist')));

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Initialize database
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id TEXT PRIMARY KEY,
        date TIMESTAMPTZ DEFAULT NOW(),
        house_no TEXT NOT NULL,
        amount DECIMAL(12, 2) NOT NULL,
        method TEXT NOT NULL,
        status TEXT NOT NULL,
        bank TEXT,
        slip_url TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_payments_date ON payments(date DESC);
      CREATE INDEX IF NOT EXISTS idx_payments_house_no ON payments(house_no);
    `);
    console.log('Database initialized');
  } catch (err) {
    console.error('Error initializing database', err);
  }
};

initDb();

app.get('/api/payments', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM payments ORDER BY date DESC');
    res.json(result.rows.map(row => ({
      id: row.id,
      date: row.date,
      houseNo: row.house_no,
      amount: parseFloat(row.amount),
      method: row.method,
      status: row.status,
      bank: row.bank,
      slipUrl: row.slip_url
    })));
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/payments', async (req, res) => {
  const { id, houseNo, amount, method, status, bank, slipUrl } = req.body;
  try {
    await pool.query(
      'INSERT INTO payments (id, house_no, amount, method, status, bank, slip_url) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [id, houseNo, amount, method, status, bank, slipUrl]
    );
    res.status(201).json({ message: 'Payment recorded' });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Handle SPA routing: serve index.html for all non-API routes
app.get('{/*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const serverPort = process.env.SERVER_PORT || 5001;
app.listen(serverPort, '0.0.0.0', () => {
  console.log(`API Server running on port ${serverPort}`);
});
