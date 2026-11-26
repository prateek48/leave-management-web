export function parseDays(value: string) {
  if (!/^\d+$/.test(value)) {
    return null;
  }
  const days = Number(value);
  return days >= 1 ? days : null;
}
