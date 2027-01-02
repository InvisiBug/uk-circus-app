const resolveApiBaseUrl = () => {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL;
  if (!configuredUrl) {
    console.error("VITE_API_BASE_URL is not configured.");
    return;
  }

  const url = new URL(configuredUrl);
  const isLocalhostApi = url.hostname === "localhost" || url.hostname === "127.0.0.1";

  // On a phone/tablet, localhost points to that device, not the dev machine.
  // Use the host serving the client so LAN previews can reach the API too.
  if (typeof window !== "undefined" && isLocalhostApi && !["localhost", "127.0.0.1"].includes(window.location.hostname)) {
    url.hostname = window.location.hostname;
  }

  return url.href.replace(/\/+$/, "");
};

export const apiBaseUrl = resolveApiBaseUrl();

export async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  if (!response.ok) throw new Error(await readError(response));
  return response;
}

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? `Request failed (${response.status}).`;
  } catch {
    return `Request failed (${response.status}).`;
  }
}

export function jsonRequest(method: "POST" | "PUT" | "PATCH", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}
