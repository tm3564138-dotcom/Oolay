import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getSystemSnapshot } from "@/lib/system";

export async function GET() {
  if (!(await getCurrentUser())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(await getSystemSnapshot());
}
