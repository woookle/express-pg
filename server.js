import app from './app.js';
import './config/database.js';
import { PORT } from './config/constants.js';

app.listen(PORT, () => {
  console.log(`🚀 API запущен на порту ${PORT}`);
  console.log(`🔐 Auth routes: http://localhost:${PORT}/api/auth`);
  console.log(`👤 User routes: http://localhost:${PORT}/api/users`);
});