import { business } from "../config/business";

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  services: string[];
  message: string;
  language: string;
}

export class ContactNotConfiguredError extends Error {
  constructor() {
    super("Contact form endpoint is not configured (VITE_CONTACT_ENDPOINT).");
    this.name = "ContactNotConfiguredError";
  }
}

export async function submitContact(payload: ContactPayload): Promise<void> {
  const endpoint = business.contact.formEndpoint;
  if (!endpoint) throw new ContactNotConfiguredError();

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Contact submission failed with status ${response.status}`);
  }
}
