export function nowTimestamp(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

export function addMinutesTimestamp(minutes: number): string {
  return new Date(Date.now() + minutes * 60_000)
    .toISOString()
    .slice(0, 19)
    .replace('T', ' ');
}

export function nowIsoLocal(): string {
  return new Date().toISOString().slice(0, 19);
}

export function todayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function toIsoDateTime(value: string | Date | null | undefined): string | null {
  if (value === null || value === undefined) {
    return null;
  }

  let text = value instanceof Date ? value.toISOString() : value;
  text = text.trim();

  if (text.includes('T')) {
    return text.replace(/Z$/, '').replace(/\.0+$/, '');
  }

  return text.replace(' ', 'T').replace(/\.0+$/, '');
}

export function normalizeDate(value: string): string {
  return value.slice(0, 10);
}

export function normalizeTime(value: string): string {
  if (/^\d{2}:\d{2}$/.test(value)) {
    return `${value}:00`;
  }
  return value.slice(0, 8);
}
