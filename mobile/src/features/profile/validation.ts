export function isValidUrl(url?: string | null): boolean {
  if (!url || !url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidDateRange(start: string, end?: string | null, isCurrent?: boolean): boolean {
  if (isCurrent || !end) return true;
  return new Date(end) >= new Date(start);
}

export function isValidPhone(phone?: string | null): boolean {
  if (!phone || !phone.trim()) return true;
  return /^\+?[0-9\s-]{7,15}$/.test(phone.trim());
}
