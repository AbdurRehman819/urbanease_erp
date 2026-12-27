const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./modules/auth/auth.routes');
const mastersRoutes = require('./modules/masters/masters.routes');
const assetsRoutes = require('./modules/assets/assets.routes');
const inventoryRoutes = require('./modules/inventory/inventory.routes');
const productionRoutes = require('./modules/production/production.routes');
const salesRoutes = require('./modules/sales/sales.routes');
const accountsRoutes = require('./modules/accounts/accounts.routes');
const financeRoutes = require('./modules/finance/finance.routes');
const reportsRoutes = require('./modules/reports/reports.routes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Industry-standard modular API mounts
app.use('/api/auth', authRoutes);
app.use('/api', mastersRoutes);
app.use('/api/assets', assetsRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api', productionRoutes);
app.use('/api/dispatch', salesRoutes);
app.use('/api/accounts', accountsRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api', reportsRoutes);

// Serve built React app in production if present
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
