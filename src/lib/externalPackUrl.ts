const STORAGE_OBJECT_PATH = /\/storage\/v1\/object\//i;
const LOVABLE_ASSET_PATH = /\/__l5e\/assets-v1\//i;

export function isExternalPackUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === "https:" &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password &&
      !STORAGE_OBJECT_PATH.test(url.pathname) &&
      !LOVABLE_ASSET_PATH.test(url.pathname)
    );
  } catch {
    return false;
  }
}