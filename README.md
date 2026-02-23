# Arepa Paris Engine 🥐🥖🌮

**Arepaparis** is a modern, healthy street food platform blending Colombian/Venezuelan traditions with Parisian elegance.

## 🗼 Technical Stack
- **Runtime**: Node.js (>=14.0.0)
- **Framework**: Express.js
- **Database**: MySQL (Hostinger Managed)
- **Security**: Helmet.js & Prepared Statements (mysql2)

## 🛡️ Persistence & Privacy
This engine is designed for **Hostinger Deployment**.
- **No data holes**: All customer data is handled through prepared statements to prevent SQL Injection.
- **Environment Isolation**: Database credentials must be set in the Hostinger hPanel Environment Variables.
- **Persistent Storage**: Use the provided `database.sql` to initialize your tables in phpMyAdmin.

## 📦 Hostinger Deployment
1. **GitHub Sync**: Connect this repo to your Hostinger Node.js App.
2. **hPanel Config**:
   - **App Entry Point**: `index.js`.
   - **Environment Variables**: Add `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`.
3. **Run Install**: Click "Run npm install" in the dashboard.
4. **Start**: Click "Start" to launch the engine.

---
*Created by Antigravity (Advanced AI Coding Assistant)*
