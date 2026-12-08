/**
 * La tienda opera en horario de Ciudad de México. En Vercel el proceso corre en
 * UTC, así que "hoy" y los cortes de día deben calcularse con esta zona y no con
 * el reloj del servidor.
 */
export const BUSINESS_TIME_ZONE = "America/Mexico_City";

const DAY_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: BUSINESS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const PARTS_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: BUSINESS_TIME_ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

/** Día de negocio en formato `YYYY-MM-DD`. */
export function businessDayKey(date: Date = new Date()): string {
  return DAY_FORMATTER.format(date);
}

function offsetMinutes(date: Date): number {
  const parts = PARTS_FORMATTER.formatToParts(date);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  const asUtc = Date.UTC(
    read("year"),
    read("month") - 1,
    read("day"),
    read("hour"),
    read("minute"),
    read("second"),
  );
  return (asUtc - date.getTime()) / 60000;
}

/** Instante exacto en que empieza el día de negocio que contiene `date`. */
export function businessDayStart(date: Date = new Date()): Date {
  const naive = new Date(`${businessDayKey(date)}T00:00:00Z`);
  return new Date(naive.getTime() - offsetMinutes(naive) * 60000);
}

/** Instante en que empieza el día de negocio `daysAgo` días atrás. */
export function businessDaysAgo(daysAgo: number, from: Date = new Date()): Date {
  const shifted = new Date(from.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return businessDayStart(shifted);
}

/** Lista de claves de día de negocio, de la más antigua a hoy (inclusive). */
export function businessDayKeys(count: number, from: Date = new Date()): string[] {
  const keys: string[] = [];
  for (let index = count - 1; index >= 0; index -= 1) {
    keys.push(businessDayKey(new Date(from.getTime() - index * 24 * 60 * 60 * 1000)));
  }
  return keys;
}
