const express = require('express');

const router = express.Router();

const DEFAULT_USER = process.env.ERP_ADMIN_USER || 'admin';
const DEFAULT_PASS = process.env.ERP_ADMIN_PASS || 'urbanease123';

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  if (
    String(username).trim().toLowerCase() === DEFAULT_USER.toLowerCase() &&
    String(password) === DEFAULT_PASS
  ) {
    return res.json({
      ok: true,
      user: {
        username: DEFAULT_USER,
        name: 'Factory Administrator',
        role: 'Admin',
      },
    });
  }

  return res.status(401).json({ error: 'Invalid username or password' });
});

module.exports = router;
