import { google } from "googleapis";
import type { LeadPayload } from "@/types";
import type { LeadStorage } from "./index";

const SCOPE = "https://www.googleapis.com/auth/spreadsheets";

function getCredentials() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!email || !key || !sheetId) {
    throw new Error(
      "Missing Google Sheets env: GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID"
    );
  }
  return {
    client_email: email,
    private_key: key.replace(/\\n/g, "\n"),
    sheetId,
  };
}

export class GoogleSheetsStorage implements LeadStorage {
  async saveLead(payload: LeadPayload): Promise<void> {
    const { client_email, private_key, sheetId } = getCredentials();
    const auth = new google.auth.GoogleAuth({
      credentials: { client_email, private_key },
      scopes: [SCOPE],
    });
    const sheets = google.sheets({ version: "v4", auth });
    const range = process.env.GOOGLE_SHEET_RANGE ?? "Sheet1";
    const row = [
      payload.name,
      payload.email,
      payload.phone ?? "",
      payload.message ?? "",
      payload.timestamp,
    ];
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range,
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [row] },
    });
  }
}