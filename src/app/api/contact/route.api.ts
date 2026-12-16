import { handleContact } from "@/lib/contact";

/* Contact form endpoint for the default (server) build. The logic lives in
   src/lib/contact.ts, shared with the Catalyst function the static build
   uses instead (catalyst/functions/contact). */
export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const { status, body } = await handleContact(input, {
    remoteIp:
      request.headers.get("cf-connecting-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
    host:
      request.headers.get("x-forwarded-host")?.split(",")[0] ??
      request.headers.get("host"),
  });
  return Response.json(body, { status });
}
