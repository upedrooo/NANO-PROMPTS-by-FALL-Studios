export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return encodeURI(`${import.meta.env.BASE_URL}${clean}`);
}
