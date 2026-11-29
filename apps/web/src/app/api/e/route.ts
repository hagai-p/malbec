import { ingest } from "@/lib/analytics";

/** Analytics beacons from the public site (anonymous, cookie-free). */
export async function POST(request: Request) {
  return ingest(request, "public");
}
