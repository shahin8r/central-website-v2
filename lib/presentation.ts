/** Match the reference's Swedish phone display without changing dial links. */
export function phoneNumber(value: string): string {
  const compact = value.replace(/[\s().-]/g, "");
  const local = compact.replace(/^(?:\+46|0046)(?:0)?/, "0");
  if (/^07\d{8}$/.test(local)) {
    return `${local.slice(0, 3)}-${local.slice(3, 6)} ${local.slice(6, 8)} ${local.slice(8)}`;
  }
  if (/^031\d{6}$/.test(local)) {
    return `031-${local.slice(3, 5)} ${local.slice(5, 7)} ${local.slice(7)}`;
  }
  return value;
}

export function viewingDate(value: string): string {
  // Vitec's offset-free timestamps already represent Swedish wall-clock time.
  // Format those without conversion; convert explicitly zoned timestamps to Sweden.
  const local = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value);
  const date = new Date(local ? `${value}Z` : value);
  const timeZone = local ? "UTC" : "Europe/Stockholm";
  if (Number.isNaN(date.getTime())) return value;
  const day = new Intl.DateTimeFormat("sv-SE", {
    weekday: "long", day: "numeric", month: "long", timeZone,
  }).format(date);
  const time = new Intl.DateTimeFormat("sv-SE", {
    hour: "2-digit", minute: "2-digit", timeZone,
  }).format(date);
  return `${day.charAt(0).toUpperCase()}${day.slice(1)} kl. ${time}`;
}
