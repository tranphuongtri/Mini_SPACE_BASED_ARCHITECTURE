require('dotenv').config();
const app = require('./src/app');
const connectMongo = require('./src/config/mongodb');

// Kết nối MongoDB trước khi start server
require('./src/config/redis'); // Khởi động Redis client

const PORT = process.env.PORT || 8083;

connectMongo().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Order Service (PU3) đang chạy tại http://localhost:${PORT}`);
  });
});