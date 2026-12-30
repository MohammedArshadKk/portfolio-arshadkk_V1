import { profile, services } from "@/content";

export async function POST(request: Request) {
  const invalid = () =>
    Response.json({ error: "Check your name, email, topic and message." }, { status: 400 });
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length")) > 16000
  )
    return invalid();
  const data = await request.json().catch(() => null);
  const field = (key: string) => (typeof data?.[key] === "string" ? data[key].trim() : "");
  const name = field("name"),
    email = field("email"),
    message = field("message"),
    service = field("service");
  if (
    !name ||
    name.length > 100 ||
    !message ||
    message.length > 1500 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !services.some(([title]) => title === service)
  )
    return invalid();
  const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n${email}`);
  return Response.json({
    draft: `mailto:${profile.email}?subject=${encodeURIComponent(service)}&body=${body}`,
  });
}
