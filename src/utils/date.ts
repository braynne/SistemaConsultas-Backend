function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function localDateTime(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(
    date.getHours(),
  )}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

export function nowTimestamp(): string {
  return localDateTime(new Date());
}

export function addMinutesTimestamp(minutes: number): string {
  return localDateTime(new Date(Date.now() + minutes * 60_000));
}

export function nowIsoLocal(): string {
  return localDateTime(new Date()).replace(' ', 'T');
}

export function todayDate(): string {
  const date = new Date();
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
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

export function toLocalTimeString(value: string): string {
  const [time, fraction = ''] = value.split('.');
  const [hours = '00', minutes = '00', seconds = '00'] = time.split(':');
  const fraction9 = fraction.padEnd(9, '0').slice(0, 9);
  const hh = hours.padStart(2, '0');
  const mm = minutes.padStart(2, '0');
  const ss = seconds.padStart(2, '0');

  if (/^0+$/.test(fraction9)) {
    return ss === '00' ? `${hh}:${mm}` : `${hh}:${mm}:${ss}`;
  }

  const length = fraction9.endsWith('000000') ? 3 : fraction9.endsWith('000') ? 6 : 9;
  return `${hh}:${mm}:${ss}.${fraction9.slice(0, length)}`;
}
