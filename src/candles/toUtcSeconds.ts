export function toUtcSeconds(datetime: string): number {
  const iso = datetime.length === 10 ? `${datetime}T00:00:00Z` : `${datetime.replace(" ", "T")}Z`;
  return Date.parse(iso) / 1000;
}
