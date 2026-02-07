import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";

const COLLECTION = "users";

// Default admin credentials
const DEFAULT_ADMIN = {
  email: "admin@citycare.com",
  password: "admin123",
  name: "System Administrator",
  role: "admin",
  createdAt: new Date(),
};

export async function POST() {
  try {
    const client = await clientPromise;
    const db = client.db();

    // Check if admin already exists
    const existingAdmin = await db.collection(COLLECTION).findOne({ 
      email: DEFAULT_ADMIN.email 
    });

    if (existingAdmin) {
      return NextResponse.json({
        success: true,
        message: "Admin user already exists",
        admin: {
          email: existingAdmin.email,
          name: existingAdmin.name,
          role: existingAdmin.role,
          createdAt: existingAdmin.createdAt,
        },
      });
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
    const result = await db.collection(COLLECTION).insertOne({
      ...DEFAULT_ADMIN,
      password: hashedPassword,
    });

    return NextResponse.json({
      success: true,
      message: "Admin user created successfully",
      admin: {
        _id: result.insertedId.toString(),
        email: DEFAULT_ADMIN.email,
        name: DEFAULT_ADMIN.name,
        role: DEFAULT_ADMIN.role,
      },
      credentials: {
        email: DEFAULT_ADMIN.email,
        password: DEFAULT_ADMIN.password,
      },
    }, { status: 201 });

  } catch (err) {
    console.error("Seed error:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to seed admin" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();

    const admin = await db.collection(COLLECTION).findOne({ email: DEFAULT_ADMIN.email });

    if (!admin) {
      return NextResponse.json({
        success: false,
        message: "Admin not seeded yet",
        seedUrl: "/api/seed",
        method: "POST",
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Admin user exists",
      admin: {
        email: admin.email,
        name: admin.name,
        role: admin.role,
        createdAt: admin.createdAt,
      },
    });

  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to check admin" },
      { status: 500 }
    );
  }
}
