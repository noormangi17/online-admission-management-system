export const resolveFileUrl = (urlPath) => {
  if (!urlPath) return "";
  if (typeof urlPath === "string" && (urlPath.startsWith("http://") || urlPath.startsWith("https://"))) {
    return urlPath;
  }
  const backendUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/api\/?$/, "");
  const cleanPath = typeof urlPath === "string" && urlPath.startsWith("/") ? urlPath : `/${urlPath}`;
  return `${backendUrl}${cleanPath}`;
};
