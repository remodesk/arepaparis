const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Database Connection Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Security and Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "script-src": ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com", "https://unpkg.com"],
            "img-src": ["'self'", "data:", "https://images.unsplash.com"],
        },
    },
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API Health Check
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'healthy', database: 'connected', timestamp: new Date() });
    } catch (error) {
        res.status(500).json({ status: 'unhealthy', database: 'error', message: error.message });
    }
});

/**
 * CUSTOMER REGISTRATION (Persistent)
 */
app.post('/api/register', async (req, res) => {
    const { name, email, phone } = req.body;
    if (!email || !name) return res.status(400).json({ error: 'Name and Email are required.' });

    try {
        const query = 'INSERT INTO customers (full_name, email, phone) VALUES (?, ?, ?)';
        await pool.execute(query, [name, email, phone]);
        res.status(201).json({ message: 'Bienvenue! Your spot is reserved.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already registered.' });
        res.status(500).json({ error: 'Database error.' });
    }
});

// Fallback to index.html for SPA behavior
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Arepa Paris Engine running on http://localhost:${PORT}`);
});
