// Sends a picture to the integration's upload endpoint (admins only; PNG, JPG or WebP, checked by its bytes) and
// returns the URL it is served at.
import type { Hass } from "../types";

export async function uploadImage(hass: Hass, file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await hass.fetchWithAuth("/api/smartnest_pro/upload", { method: "POST", body });
  if (!res.ok) throw new Error(String(res.status));
  const { url } = await res.json();
  return url as string;
}
