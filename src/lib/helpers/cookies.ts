export type CookieOptions = {
  path?: string;
  maxAge?: number;
  sameSite?: "Strict" | "Lax" | "None";
  secure?: boolean;
};

export function getCookie(name: string): string | undefined {
  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie.split(";").map((value) => value.trim()).find((value) => value.startsWith(prefix));
  if (!cookie) return undefined;

  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return undefined;
  }
}

export function setCookie(name: string, value: string, options: CookieOptions = {}): void {
  const attributes = [`Path=${options.path ?? "/"}`];
  if (options.maxAge !== undefined) attributes.push(`Max-Age=${options.maxAge}`);
  if (options.sameSite) attributes.push(`SameSite=${options.sameSite}`);
  if (options.secure) attributes.push("Secure");

  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${attributes.join("; ")}`;
}

export function deleteCookie(name: string, path = "/"): void {
  setCookie(name, "", { path, maxAge: 0, sameSite: "Lax" });
}
