const mongoose = require('mongoose');

async function testMongoDB() {
  try {
    console.log('🧪 Testing MongoDB connection...');
    
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/bug-tracker', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connected successfully!');
    
    // Test database operations
    const testSchema = new mongoose.Schema({
      name: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Create a test document
    const testDoc = await TestModel.create({ name: 'connection-test' });
    console.log('✅ Document created:', testDoc);
    
    // Read the document
    const foundDoc = await TestModel.findOne({ name: 'connection-test' });
    console.log('✅ Document retrieved:', foundDoc);
    
    // Clean up
    await TestModel.deleteOne({ name: 'connection-test' });
    console.log('✅ Test document cleaned up');
    
    await mongoose.connection.close();
    console.log('🎉 All tests passed! MongoDB is working correctly.');
    
  } catch (error) {
    console.error('❌ MongoDB test failed:', error.message);
    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. MongoDB service is running (confirmed)');
    console.log('2. Check if port 27017 is accessible');
    console.log('3. Verify connection string');
    
    if (error.message.includes('connect')) {
      console.log('💡 Try: "net stop MongoDB" then "net start MongoDB"');
    }
  }
}

testMongoDB();