import { NextResponse } from "next/server";

// jangan di-cache: healthcheck harus mencerminkan proses yang sedang jalan
export const dynamic = "force-dynamic";

// cek murah yang menangkap kesalahan deploy paling sering: env tidak ter-inject
const required = ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"];

export function GET() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    return NextResponse.json({ status: "degraded", missing }, { status: 503 });
  }
  return NextResponse.json({ status: "ok", uptime: Math.floor(process.uptime()) });
}
