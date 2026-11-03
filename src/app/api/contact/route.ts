import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(120),
  email: z.string().trim().email("A valid email address is required."),
  service: z.enum(
    ["Translation", "Transcription", "Audio Recording", "Not sure yet"],
    { message: "Please choose a service." }
  ),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters).").max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const first = parsed.error.issues[0]?.message ?? "Invalid request.";
      return NextResponse.json({ ok: false, error: first }, { status: 400 });
    }

    // Best-effort persistence: serverless hosts (e.g. Vercel) expose a
    // read-only / ephemeral filesystem, so SQLite writes can fail there.
    // The demo must still accept the request gracefully in that case.
    try {
      const saved = await db.contactRequest.create({ data: parsed.data });
      return NextResponse.json({ ok: true, id: saved.id, persisted: true }, { status: 201 });
    } catch (dbError) {
      console.error("[api/contact] DB insert failed (non-fatal):", dbError);
      return NextResponse.json({ ok: true, id: null, persisted: false }, { status: 202 });
    }
  } catch (error) {
    console.error("[api/contact] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our side. Please try again." },
      { status: 500 }
    );
  }
}
