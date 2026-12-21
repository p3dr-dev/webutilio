const BASE_URL = "/webutilio";
const base = BASE_URL.replace(/\/+$/, "");
function withBase(path) {
  if (!path) return base || "/";
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith("//") || path.startsWith("#")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
function absoluteUrl(path) {
  const site = "https://p3dr-dev.github.io";
  return new URL(withBase(path), site).href;
}

export { absoluteUrl as a, withBase as w };
