const app = require('./app');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bug-tracker';

// Debug info
console.log('🚀 Starting MERN Bug Tracker Server...');
console.log('📊 Environment:', process.env.NODE_ENV || 'development');
console.log('🗄️  MongoDB URI:', MONGODB_URI);

// Connect to MongoDB - REMOVED DEPRECATED OPTIONS
mongoose.connect(MONGODB_URI)
.then(() => {
  console.log('✅ Connected to MongoDB');
  
  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🐛 API Base: http://localhost:${PORT}/api/bugs`);
    console.log('\n📋 Available endpoints:');
    console.log('   GET    /api/health');
    console.log('   GET    /api/bugs');
    console.log('   POST   /api/bugs');
    console.log('   GET    /api/bugs/:id');
    console.log('   PUT    /api/bugs/:id');
    console.log('   DELETE /api/bugs/:id');
  });
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error.message);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed.');
  process.exit(0);
});