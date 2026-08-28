import { NextRequest, NextResponse } from "next/server";

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateFormData = (data: unknown) => {
  if (typeof data !== "object" || data === null) {
    return { valid: false, error: "Invalid request data" };
  }

  const { name, email, phone, message } = data as Record<string, unknown>;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return { valid: false, error: "Name is required" };
  }

  if (!email || typeof email !== "string" || !validateEmail(email)) {
    return { valid: false, error: "Valid email is required" };
  }

  if (!message || typeof message !== "string" || message.trim().length === 0) {
    return { valid: false, error: "Message is required" };
  }

  if (message.trim().length < 10) {
    return { valid: false, error: "Message must be at least 10 characters" };
  }

  return { valid: true };
};

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate form data
    const validation = validateFormData(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // TODO: Integrate with email service (Resend or Nodemailer)
    // For now, just log the data
    console.log("Contact form submission:", body);

    // Return success response
    return NextResponse.json(
      { message: "Message received. Thank you for reaching out!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
