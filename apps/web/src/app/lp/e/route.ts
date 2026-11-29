import { ingest } from "@/lib/analytics";

/** Analytics beacons from the LP site. proxy.ts requires a session for every /lp path. */
export async function POST(request: Request) {
  return ingest(request, "lp");
}
