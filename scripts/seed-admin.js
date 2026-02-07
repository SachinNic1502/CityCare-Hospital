#!/usr/bin/env node

/**
 * Admin Seeder Script
 * 
 * Run this script to seed the default admin user in MongoDB.
 * Usage: node scripts/seed-admin.js
 * 
 * Requires MONGODB_URI environment variable to be set.
 */

const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

const DEFAULT_ADMIN = {
  email: "admin@citycare.com",
  password: "admin123",
  name: "System Administrator",
  role: "admin",
  createdAt: new Date(),
};

async function seedAdmin() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("❌ Error: MONGODB_URI environment variable is not set");
    console.error("\nPlease set it before running this script:");
    console.error("  export MONGODB_URI='mongodb+srv://username:password@cluster.mongodb.net/dbname'");
    console.error("\nOr create a .env file with MONGODB_URI");
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    console.log("🔌 Connecting to MongoDB...");
    await client.connect();
    console.log("✅ Connected to MongoDB\n");

    const db = client.db();
    const collection = db.collection("users");

    // Check if admin already exists
    const existingAdmin = await collection.findOne({ email: DEFAULT_ADMIN.email });

    if (existingAdmin) {
      console.log("ℹ️  Admin user already exists:");
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Name: ${existingAdmin.name}`);
      console.log(`   Role: ${existingAdmin.role}`);
      console.log(`   Created: ${existingAdmin.createdAt}`);
      console.log("\n✅ No action needed.");
      return;
    }

    // Create admin user
    console.log("🔐 Hashing password...");
    const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);

    console.log("👤 Creating admin user...");
    const result = await collection.insertOne({
      ...DEFAULT_ADMIN,
      password: hashedPassword,
    });

    console.log("\n✅ Admin user created successfully!");
    console.log("\n📋 Admin Details:");
    console.log(`   ID: ${result.insertedId}`);
    console.log(`   Email: ${DEFAULT_ADMIN.email}`);
    console.log(`   Password: ${DEFAULT_ADMIN.password}`);
    console.log(`   Name: ${DEFAULT_ADMIN.name}`);
    console.log(`   Role: ${DEFAULT_ADMIN.role}`);
    console.log("\n🚀 You can now login at: http://localhost:3001/login");

  } catch (error) {
    console.error("\n❌ Error seeding admin:", error.message);
    process.exit(1);
  } finally {
    await client.close();
    console.log("\n🔌 Disconnected from MongoDB");
  }
}

// Run the seeder
seedAdmin();
