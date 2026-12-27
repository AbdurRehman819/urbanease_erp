require('dotenv').config();
const app = require('./server/app');

const PORT = Number(process.env.PORT || 5000);

app.listen(PORT, () => {
  console.log(`UrbanEase ERP API running on http://localhost:${PORT}`);
});
