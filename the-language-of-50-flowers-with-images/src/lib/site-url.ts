/** An app origin, not an Arena conversation URL or a private preview URL. */
export function getShareOrigin(value?: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    const restrictedDomains = ["e2b.app", "trycloudflare.com", "localhost"];
    if (
      restrictedDomains.some((domain) => host === domain || host.endsWith(`.${domain}`)) ||
      /^127(?:\.\d{1,3}){3}$/.test(host) ||
      host === "[::1]" ||
      host === "0.0.0.0" ||
      host === "[::]"
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}
