import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";
import { generateToken, setAuthCookie } from "@/lib/auth";

const COLLECTION = "users";

// Default admin credentials (for initial seeding)
const DEFAULT_ADMIN = {
  email: "admin@citycare.com",
  password: "admin123", // This will be hashed
  name: "System Administrator",
  role: "admin",
  createdAt: new Date(),
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db();

    // Check if any users exist, if not seed default admin
    const userCount = await db.collection(COLLECTION).countDocuments();
    if (userCount === 0) {
      // Seed default admin
      const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
      await db.collection(COLLECTION).insertOne({
        ...DEFAULT_ADMIN,
        password: hashedPassword,
      });
      console.log("Default admin user seeded");
    }

    // Find user by email
    const user = await db.collection(COLLECTION).findOne({ email: email.toLowerCase() });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    });

    // Return user data (excluding password)
    const { password: _, ...userWithoutPassword } = user;

    // Create response with cookie
    const response = NextResponse.json({
      success: true,
      user: {
        ...userWithoutPassword,
        _id: user._id.toString(),
      },
    });

    // Set HTTP-only cookie
    response.headers.set("Set-Cookie", setAuthCookie(token));

    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Login failed" },
      { status: 500 }
    );
  }
}
