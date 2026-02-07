import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { validateEmail, validatePhoneNumber, sanitizeString, validateRequired, validateDate, validateAge } from "@/lib/validation";

type AppointmentStatus = "Confirmed" | "Pending" | "Cancelled";

type AppointmentInput = {
  patientName: string;
  age: string;
  gender: string;
  phoneNumber: string;
  email?: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
};

const COLLECTION = "appointments";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const date = searchParams.get("date");
    const limit = searchParams.get("limit");

    const query: Record<string, unknown> = {};
    
    // Validate and sanitize query params
    if (status && ["Confirmed", "Pending", "Cancelled"].includes(status)) {
      query.status = status;
    }
    if (date && validateDate(date)) {
      query.date = date;
    }

    const client = await clientPromise;
    const db = client.db();

    const cursor = db.collection(COLLECTION).find(query).sort({ createdAt: -1 });
    if (limit) cursor.limit(Math.min(Number(limit) || 50, 200));

    const appointments = await cursor.toArray();

    return NextResponse.json({ ok: true, data: appointments });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<AppointmentInput>;

    const requiredFields: Array<keyof AppointmentInput> = [
      "patientName",
      "age",
      "gender",
      "phoneNumber",
      "department",
      "doctor",
      "date",
      "timeSlot",
    ];

    for (const f of requiredFields) {
      if (!validateRequired(body[f])) {
        return NextResponse.json(
          { ok: false, error: `Missing field: ${String(f)}` },
          { status: 400 }
        );
      }
    }

    // Validate email if provided
    if (body.email && !validateEmail(body.email)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate phone number
    if (!validatePhoneNumber(body.phoneNumber!)) {
      return NextResponse.json(
        { ok: false, error: "Invalid phone number format" },
        { status: 400 }
      );
    }

    // Validate age
    if (!validateAge(body.age!)) {
      return NextResponse.json(
        { ok: false, error: "Invalid age (must be 0-120)" },
        { status: 400 }
      );
    }

    // Validate date
    if (!validateDate(body.date!)) {
      return NextResponse.json(
        { ok: false, error: "Invalid date format" },
        { status: 400 }
      );
    }

    // Sanitize and create document
    const appointmentDoc = {
      patientName: sanitizeString(String(body.patientName)),
      age: String(body.age),
      gender: sanitizeString(String(body.gender)),
      phoneNumber: sanitizeString(String(body.phoneNumber)),
      email: body.email ? sanitizeString(String(body.email)) : "",
      department: sanitizeString(String(body.department)),
      doctor: sanitizeString(String(body.doctor)),
      date: String(body.date),
      timeSlot: sanitizeString(String(body.timeSlot)),
      status: (body as any).status && ["Confirmed", "Pending", "Cancelled"].includes((body as any).status) 
        ? String((body as any).status) 
        : ("Confirmed" as AppointmentStatus),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const client = await clientPromise;
    const db = client.db();

    const result = await db.collection(COLLECTION).insertOne(appointmentDoc);

    return NextResponse.json({ ok: true, data: { _id: result.insertedId, ...appointmentDoc } }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
