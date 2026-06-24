import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { getEmailError, getPhoneError } from "../../../lib/validation.js";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "partner-requests.txt");

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();

  const phoneError = getPhoneError(phone);
  if (phoneError) {
    return Response.json({ error: phoneError }, { status: 400 });
  }

  const emailError = getEmailError(email);
  if (emailError) {
    return Response.json({ error: emailError }, { status: 400 });
  }

  const entry = [
    "---",
    `Дата: ${new Date().toISOString()}`,
    `ФИО: ${name || "—"}`,
    `Телефон: ${phone}`,
    `Email: ${email || "—"}`,
    "",
  ].join("\n");

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(DATA_FILE, entry, "utf8");
  } catch {
    return Response.json({ error: "Не удалось сохранить заявку" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
