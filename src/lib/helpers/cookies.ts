export type CookieOptions = {
  path?: string;
  maxAge?: number;
  sameSite?: "Strict" | "Lax" | "None";
  secure?: boolean;
};

export function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;

  const encodedName = encodeURIComponent(name);
  const cookie = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => {
      const separator = part.indexOf("=");
      if (separator < 0) return false;

      const cookieName = part.slice(0, separator);
      try {
        return decodeURIComponent(cookieName) === name || cookieName === encodedName;
      } catch {
        return cookieName === encodedName;
      }
    });
  console.log("🚀 ~ getCookie ~ cookie:", cookie);
  if (!cookie) return undefined;

  const valueStart = cookie.indexOf("=") + 1;

  try {
    return decodeURIComponent(cookie.slice(valueStart));
  } catch {
    return cookie.slice(valueStart);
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
