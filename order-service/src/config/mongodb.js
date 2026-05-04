const mongoose = require('mongoose');

const connectMongo = async () => {
  try {
    const uri = process.env.MONGODB_CONNECTIONSTRING || 
      "mongodb+srv://legiakhanhtrongsang_db_user:RMb5H7IY3ZS70NVg@cluster0.v8fa6ha.mongodb.net/vippp?appName=Cluster0";
    
    console.log("🔗 Connecting to:", uri.substring(0, 30) + "..."); // debug
    
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB error:', err.message);
    process.exit(1);
  }
};

module.exports = connectMongo;