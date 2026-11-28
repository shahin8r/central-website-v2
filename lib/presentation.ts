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
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const day = new Intl.DateTimeFormat("sv-SE", {
    weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Stockholm",
  }).format(date);
  const time = new Intl.DateTimeFormat("sv-SE", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Stockholm",
  }).format(date);
  return `${day.charAt(0).toUpperCase()}${day.slice(1)} kl. ${time}`;
}
