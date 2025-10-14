import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function clearDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('\nClearing users collection...');
    const result = await mongoose.connection.db.collection('users').deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} users`);

    console.log('\nClearing messages collection...');
    const msgResult = await mongoose.connection.db.collection('messages').deleteMany({});
    console.log(`✅ Deleted ${msgResult.deletedCount} messages`);

    console.log('\n🎉 Database cleared successfully!');
    console.log('You can now register fresh users.\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

clearDatabase();
