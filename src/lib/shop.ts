// One place for the shop's facts, so every page shows the same details.

export const PHONE_DISPLAY = "07413 536353";
export const PHONE_HREF = "tel:+447413536353";
export const FACEBOOK_URL = "https://www.facebook.com/p/Sams-Cuts-61552116857669/";
export const ADDRESS_LINES = ["286 Colne Rd", "Burnley", "BB10 1DZ"] as const;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sam%27s%20Cuts%2C%20286%20Colne%20Rd%2C%20Burnley%20BB10%201DZ";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Sam%27s%20Cuts%2C%20286%20Colne%20Rd%2C%20Burnley%20BB10%201DZ";
export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2356.127547685189!2d-2.2367981233591347!3d53.80501407242583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487b91cdb1ee6387%3A0x702784a60de6bc67!2sSam%27s%20Cuts!5e0!3m2!1sen!2suk!4v1778667628398!5m2!1sen!2suk";

/** Opening hours by day of week (0 = Sunday). null = closed. Hours are 24h. */
export const HOURS: Array<{ day: string; open: number; close: number } | null> = [
  null,
  null,
  { day: "Tuesday", open: 9, close: 18 },
  { day: "Wednesday", open: 9, close: 18 },
  { day: "Thursday", open: 9, close: 18 },
  { day: "Friday", open: 9, close: 18 },
  { day: "Saturday", open: 9, close: 17 },
];

export const HOURS_SUMMARY = [
  { days: "Tuesday to Friday", time: "9am to 6pm", dayIndexes: [2, 3, 4, 5] },
  { days: "Saturday", time: "9am to 5pm", dayIndexes: [6] },
  { days: "Sunday & Monday", time: "Closed", dayIndexes: [0, 1] },
] as const;

export type Service = { name: string; price: string; note: string; from?: boolean };

export const SERVICES: Service[] = [
  {
    name: "Normal fade",
    price: "£9",
    note: "Everyday fade, blended and tidied up.",
  },
  {
    name: "Skin fade",
    price: "£10",
    note: "Taken down to the skin with a close blend.",
  },
  {
    name: "Skin fade + shave or beard",
    price: "£15",
    note: "The skin fade with a shave or beard tidy added.",
  },
  { name: "Beard", price: "£10", note: "Shaping, tidy-up and line work." },
  { name: "Shave", price: "£10", note: "Clean shave with the edges detailed." },
  {
    name: "Colouring",
    price: "£15",
    from: true,
    note: "Price depends on length and colour.",
  },
  { name: "Threading", price: "£5", from: true, note: "Brows and facial hair edges." },
  { name: "Facial", price: "£20", from: true, note: "Cleanse and refresh." },
];

/** Shop time in Burnley, whatever the visitor's own time zone. */
function londonNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { weekday, hour: Number(get("hour")) % 24, minute: Number(get("minute")) };
}

function formatHour(h: number) {
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${suffix}`;
}

export function getOpenStatus(date = new Date()) {
  const { weekday, hour, minute } = londonNow(date);
  const now = hour + minute / 60;
  const today = HOURS[weekday];

  if (today && now >= today.open && now < today.close) {
    return { open: true, weekday, text: `Open now, until ${formatHour(today.close)}` };
  }

  if (today && now < today.open) {
    return { open: false, weekday, text: `Closed now, opens ${formatHour(today.open)} today` };
  }

  for (let i = 1; i <= 7; i++) {
    const next = HOURS[(weekday + i) % 7];
    if (next) {
      const when = i === 1 ? "tomorrow" : next.day;
      return { open: false, weekday, text: `Closed now, opens ${formatHour(next.open)} ${when}` };
    }
  }

  return { open: false, weekday, text: "Closed now" };
}
