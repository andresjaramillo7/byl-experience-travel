import type { LeadPayload } from "@/types";
import { siteConfig } from "@/config/site";
import { GoogleSheetsStorage } from "./google-sheets";

export interface LeadStorage {
  saveLead(payload: LeadPayload): Promise<void>;
}

export function getLeadStorage(): LeadStorage {
  const { storage } = siteConfig;
  if (storage.type === "google-sheets") {
    return new GoogleSheetsStorage();
  }
  throw new Error(`Unknown storage type: ${storage.type}`);
}
