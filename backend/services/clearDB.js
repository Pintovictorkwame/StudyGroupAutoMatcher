// backend/scripts/clearDatabase.js
import { query } from '../config/db.js';

const clearDatabase = async () => {
  try {
    console.log('🗑️  Clearing database...');
    
    // Disable foreign key checks
    await query('SET FOREIGN_KEY_CHECKS = 0');
    
    // Your exact table names from schema.sql
    await query('TRUNCATE TABLE availability');
    await query('TRUNCATE TABLE enrollments');
    await query('TRUNCATE TABLE users');
    await query('TRUNCATE TABLE courses');
    
    // Re-enable foreign key checks
    await query('SET FOREIGN_KEY_CHECKS = 1');
    
    console.log('✅ Database cleared!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

clearDatabase();