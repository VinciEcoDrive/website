import { NextResponse } from "next/server";
import { getVersion } from "@/lib/release";

// Read APP_VERSION on every request. The body format is a contract with
// ved-deployer and the CI smoke test, which grep it literally.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ status: "ok", version: getVersion() }, { headers: { "Cache-Control": "no-store" } });
}
